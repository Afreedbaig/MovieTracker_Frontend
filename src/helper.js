import { url as U } from "./url";
export default async function Fetch(url, options, context, retry = false) {
    const first = await fetch(url, options);
    let data = null;
    if (first.ok) {
        data = await first.json();
    }
    console.log(data);
    if (
        data?.Errmessage != undefined &&
        data.Errmessage != "TokenExpiredError"
    ) {
        context.Settoast(data?.Errmessage);
    }
    if (data?.Goodmessage != undefined) {
        context.Settoast(data?.Goodmessage);
        console.log(data?.Goodmessage);
    }
    if (first.status == 401 && retry == false) {
        const sec = await fetch(`${U}/api/refresh`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
        });
        if (sec.status == 401) {
            context.SetUser(null);
            return null;
        } else {
            return Fetch(url, options, context, true);
        }
    }
    return data;
}
