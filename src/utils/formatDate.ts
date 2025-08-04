// Format a date string to "Month Day, Year" format
// This utility function can be used across the application to maintain consistent date formatting.
const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

export default formatDate;