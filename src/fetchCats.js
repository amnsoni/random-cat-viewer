export default async function fetchCats() {
    const API = 'https://api.freeapi.app/api/v1/public/cats/cat/random';
    try {
        const res = await fetch(API);
        const data = await res.json();
        return data?.data;
    } catch (error) {
        console.error(error);
    }
}