import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { telemetry } from "./hud/panels.mjs";

const API_ROOT = "https://api.github.com";
const DEFAULT_OWNER = "DevChiniwala";
const owner = (
  process.env.PROFILE_OWNER ||
  process.env.GITHUB_REPOSITORY_OWNER ||
  process.env.GITHUB_REPOSITORY?.split("/")[0] ||
  DEFAULT_OWNER
).trim();

if (!owner) {
  throw new Error("A GitHub profile owner is required.");
}

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "profile-telemetry-generator",
  "X-GitHub-Api-Version": "2022-11-28",
};

if (token) {
  headers.Authorization = `Bearer ${token}`;
}

async function github(pathname) {
  const response = await fetch(`${API_ROOT}${pathname}`, { headers });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `GitHub API request failed (${response.status} ${response.statusText}) for ${pathname}: ${body.slice(0, 300)}`,
    );
  }

  return response.json();
}

async function listOwnedPublicRepositories(login) {
  const repositories = [];

  for (let page = 1; ; page += 1) {
    const batch = await github(
      `/users/${encodeURIComponent(login)}/repos?type=owner&sort=full_name&direction=asc&per_page=100&page=${page}`,
    );

    repositories.push(...batch);

    if (batch.length < 100) {
      break;
    }
  }

  return repositories.filter(
    (repository) =>
      repository.private === false &&
      repository.owner?.login?.toLowerCase() === login.toLowerCase(),
  );
}

async function listMergedPublicPullRequests(login) {
  const pullRequests = [];
  const query = `author:${login} is:pr is:merged is:public`;

  for (let page = 1; ; page += 1) {
    const result = await github(
      `/search/issues?q=${encodeURIComponent(query)}&sort=updated&order=desc&per_page=100&page=${page}`,
    );

    pullRequests.push(...result.items);

    if (
      result.items.length < 100 ||
      pullRequests.length >= Math.min(result.total_count, 1000)
    ) {
      return {
        total: result.total_count,
        items: pullRequests,
      };
    }
  }
}

async function collectTelemetry() {
  const user = await github(`/users/${encodeURIComponent(owner)}`);
  const canonicalOwner = user.login;
  const ownedPublicRepositories = await listOwnedPublicRepositories(canonicalOwner);
  const mergedPullRequests = await listMergedPublicPullRequests(canonicalOwner);
  const sourceRepositories = ownedPublicRepositories.filter(
    (repository) => repository.fork === false,
  );

  const languageResults = await Promise.all(
    sourceRepositories.map((repository) =>
      github(
        `/repos/${encodeURIComponent(canonicalOwner)}/${encodeURIComponent(repository.name)}/languages`,
      ),
    ),
  );

  const languageBytes = new Map();
  for (const languages of languageResults) {
    for (const [language, bytes] of Object.entries(languages)) {
      languageBytes.set(language, (languageBytes.get(language) || 0) + bytes);
    }
  }

  const totalLanguageBytes = [...languageBytes.values()].reduce(
    (total, bytes) => total + bytes,
    0,
  );
  const rankedLanguages = [...languageBytes.entries()].sort(
    ([nameA, bytesA], [nameB, bytesB]) =>
      bytesB - bytesA || nameA.localeCompare(nameB),
  );
  const visibleLanguages = rankedLanguages.slice(0, 6);
  const otherBytes = rankedLanguages
    .slice(6)
    .reduce((total, [, bytes]) => total + bytes, 0);

  if (otherBytes > 0) {
    visibleLanguages.push(["Other", otherBytes]);
  }

  const externalRepositoriesContributed = new Set(
    mergedPullRequests.items
      .map((pullRequest) => pullRequest.repository_url.split("/repos/")[1])
      .filter(Boolean)
      .filter(
        (fullName) =>
          !fullName.toLowerCase().startsWith(`${canonicalOwner.toLowerCase()}/`),
      ),
  );

  return {
    owner: canonicalOwner,
    publicRepositories: user.public_repos,
    ownedSourceRepositories: sourceRepositories.length,
    mergedPublicPullRequests: mergedPullRequests.total,
    externalRepositoriesContributed: externalRepositoriesContributed.size,
    generatedDate: new Date().toISOString().slice(0, 10),
    languages: visibleLanguages.map(([name, bytes]) => ({
      name,
      bytes,
      percentage: totalLanguageBytes === 0 ? 0 : (bytes / totalLanguageBytes) * 100,
    })),
    totalLanguageBytes,
  };
}

const data = await collectTelemetry();

if (process.argv.includes("--summary")) {
  process.stdout.write(`${JSON.stringify(data, null, 2)}\n`);
} else {
  const assets = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "assets");
  await mkdir(assets, { recursive: true });
  await writeFile(path.join(assets, "telemetry.svg"), telemetry(data), "utf8");
  process.stdout.write("Updated the telemetry.\n");
}
