import {game} from "./news";

export async function getNews() {
    return new Promise<typeof news>((resolve) => {
        setTimeout(() => {
            resolve(news);
        }, 1000);
    });
}