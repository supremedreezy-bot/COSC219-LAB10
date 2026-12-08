export async function getJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Request failed: ${response.status} ${response.statusText}`
        );
    }

    return await response.json();
}

export async function loadTrails(url) {
    const data = await getJSON(url);
    return data?.trails ?? [];
}

export function describeError(err) {
    if (err instanceof SyntaxError) {
        return "The server sent something that was not JSON.";
    }

    if (err instanceof TypeError) {
        return "Could not reach the server. Check your connection.";
    }

    return err.message;
}

export async function withState(url, {
    onLoading,
    onLoaded,
    onEmpty,
    onError
}) {
    onLoading();

    try {
        const trails = await loadTrails(url);

        if (trails.length === 0) {
            onEmpty();
            return "empty";
        }

        onLoaded(trails);
        return "loaded";

    } catch (err) {
        onError(describeError(err));
        return "error";
    }
}