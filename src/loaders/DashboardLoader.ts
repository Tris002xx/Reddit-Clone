const DashboardLoader = async () => {
    const response = await fetch("http://localhost:3000/api/posts");

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    const items = await response.json();
    return items;
};

export default DashboardLoader;
