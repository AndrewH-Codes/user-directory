export async function fetchUsers(){
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
        throw new Error("Failed to retrieve users.");
    }

    return await response.json();

}