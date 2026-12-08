function jqLoadTrails(url) {
    return $.getJSON(url).then(data => {
        return data?.trails ?? [];
    });
}

function jqDescribeError(jqXHR, textStatus) {
    if (jqXHR.status === 0) {
        return "Could not reach the server. Check your connection.";
    }

    if (textStatus === "parsererror") {
        return "The server sent something that was not JSON.";
    }

    return `Request failed: ${jqXHR.status} ${jqXHR.statusText}`;
}

function jqRenderTrails(trails, $list) {
    $list.empty();

    for (const trail of trails) {
        const $item = $("<li>")
            .addClass("list-group-item");

        const $name = $("<span>")
            .addClass("fw-semibold")
            .text(trail.name);

        const $description = $("<span>")
            .addClass("text-body-secondary ms-2")
            .text(`${trail.km} km · ${trail.rating}`);

        $item.append($name, $description);
        $list.append($item);
    }

    return $list;
}

function jqExists(selector) {
    return $(selector).length > 0;
}