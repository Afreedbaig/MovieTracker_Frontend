import { url as U } from "./url";
export default async function Fetch(url, options, context, retry = false) {
    const first = await fetch(url, options);
    let data = await first.json();
    // if (first.ok) {
    //     data =
    // }
    // console.log(data);
    if (
        data?.Errmessage != undefined &&
        data?.Errmessage != "jwt must be provided"
    ) {
        context.Settoast(data?.Errmessage);
    }
    if (data?.Goodmessage != undefined) {
        context.Settoast(data?.Goodmessage);
        // console.log(data?.Goodmessage);
    }
    if (
        first.status == 401 &&
        data?.Errmessage != "jwt must be provided" &&
        retry == false
    ) {
        const sec = await fetch(`${U}/api/refresh`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
        });
        const really = await sec.json();
        console.log(really);
        if (sec.status == 401 && really.Errmessage != "jwt must be provided") {
            context.SetUser(null);
            return null;
        } else {
            return Fetch(url, options, context, true);
        }
    }
    if (typeof data == "object") {
        return data;
    } else {
        return null;
    }
}
