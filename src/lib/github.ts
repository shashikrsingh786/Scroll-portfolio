// GitHub API integration

export async function getRepoStats(owner: string, repo: string) {
    try {
        const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
        if (!response.ok) return null;
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`Error fetching stats for ${owner}/${repo}`, error);
        return null;
    }
}

export async function getRepoLanguages(owner: string, repo: string) {
    try {
        const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/languages`);
        if (!response.ok) return null;
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`Error fetching languages for ${owner}/${repo}`, error);
        return null;
    }
}
