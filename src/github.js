// Tiny GitHub REST client using built-in fetch (no dependencies).

const PER_PAGE = 100;
const MAX_PAGES = 30;

function client(token) {
  async function gh(method, path, body) {
    const res = await fetch(`https://api.github.com${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "maintainermate",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 300);
      const err = new Error(
        `GitHub ${method} ${path.split("?")[0]} failed with status ${res.status}: ${detail}`
      );
      err.status = res.status;
      throw err;
    }
    return res.status === 204 ? null : res.json();
  }

  // Walks every page of a list endpoint, up to MAX_PAGES pages.
  async function paginate(path) {
    const items = [];
    for (let page = 1; page <= MAX_PAGES; page++) {
      const sep = path.includes("?") ? "&" : "?";
      const batch = await gh("GET", `${path}${sep}per_page=${PER_PAGE}&page=${page}`);
      items.push(...batch);
      if (batch.length < PER_PAGE) break;
    }
    return items;
  }

  return {
    getPull: (repo, n) => gh("GET", `/repos/${repo}/pulls/${n}`),
    getPullFiles: (repo, n) => paginate(`/repos/${repo}/pulls/${n}/files`),
    getIssue: (repo, n) => gh("GET", `/repos/${repo}/issues/${n}`),
    listComments: (repo, n) => paginate(`/repos/${repo}/issues/${n}/comments`),
    createComment: (repo, n, body) => gh("POST", `/repos/${repo}/issues/${n}/comments`, { body }),
    updateComment: (repo, id, body) => gh("PATCH", `/repos/${repo}/issues/comments/${id}`, { body }),
    addLabels: (repo, n, labels) => gh("POST", `/repos/${repo}/issues/${n}/labels`, { labels }),
    getViewer: async () => (await gh("GET", "/user")).login,
    // Reads the optional per-repo guidelines file from the default branch
    // (no ref, so a PR can't change the rules that judge itself). Returns
    // null when the file doesn't exist or isn't a regular file.
    getCustomPrompt: async (repo) => {
      let data;
      try {
        data = await gh("GET", `/repos/${repo}/contents/.github/maintainermate.md`);
      } catch (err) {
        if (err.status === 404) return null;
        throw err;
      }
      if (!data || data.type !== "file" || typeof data.content !== "string") return null;
      const text =
        data.encoding === "base64"
          ? Buffer.from(data.content, "base64").toString("utf8")
          : data.content;
      return text.trim() ? text : null;
    },
  };
}

module.exports = { client };
