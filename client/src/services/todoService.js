const BASE_URL = "http://localhost/todo-list/server/api/todos";

const sendPost = async (endpoint, dataObj = {}) => {
    const form = new FormData();
    
    for (const key in dataObj) {
        if (dataObj[key] !== undefined && dataObj[key] !== null) {
            form.append(key, dataObj[key]);
        }
    }
    
    const res = await fetch(BASE_URL + endpoint, {
        method: "POST",
        body: form,
        credentials: "include"
    });
    
    try {
        return await res.json();
    } catch (e) {
        return { success: false, message: "API request failed." };
    }
};

export async function getTodos() {
    try {
        const res = await fetch(BASE_URL + "/index.php", { credentials: "include" });
        return await res.json();
    } catch (e) {
        return [];
    }
}

export async function createTodo(data) {
    return await sendPost("/create.php", data);
}

export async function updateTodo(id, data) {
    return await sendPost("/update.php", { id, ...data });
}

export async function deleteTodo(id) {
    return await sendPost("/delete.php", { id });
}

