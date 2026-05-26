const API_URL = "https://localhost:7161/api/contact";
export async function getContacts() {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
}
export async function createContact(data) {
    await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
}
export async function updateContact(id, data) {
    await fetch(`${API_URL}/${id}/update`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
}
export async function deleteContact(id) {
    await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
}