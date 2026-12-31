export default async function Fetch(url, options, context, retry = false) {
    const first = await fetch(url, options);
    const data = await first.json();
    console.log(data);
    if (data?.Errmessage != undefined && data.Errmessage != "Jwt expired") {
        context.Settoast(data?.Errmessage);
    }
    if (data?.Goodmessage != undefined) {
        context.Settoast(data?.Goodmessage);
    }
    if (
        first.status == 401 &&
        data.Errmessage == "Jwt expired" &&
        retry == false
    ) {
        const sec = await fetch("/refresh", {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
        });
        const data = await sec.json();
        if (sec.status == 401 && data.Errmessage == "Jwt expired") {
            context.SetUser(null);
            return null;
        }
        return Fetch(url, options, context, true);
    }
    return data;
}
