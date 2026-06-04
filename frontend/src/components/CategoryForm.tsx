import React, { useState } from "react";
import { Button, TextField } from "../vibes";

interface CategoryFormProps {
    onSubmit: (name: string) => Promise<void>;
    onCancel: () => void;
}

export function CategoryForm({ onSubmit, onCancel }: CategoryFormProps) {
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const categoryName = name.trim();

        if (!categoryName) {
            setError("Category name is required");
            return;
        }

        try {
            setIsSubmitting(true);
            await onSubmit(categoryName);
            setName("");
            setError("");
        } catch (error) {
            console.error("Category submission error:", error);
            setError("Failed to create category");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
            <TextField
                label="Category Name"
                type="text"
                placeholder="Enter category name"
                value={name}
                onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                }}
                error={error}
                fullWidth
                required
            />

            <div
                style={{
                    display: "flex",
                    gap: "0.5rem",
                    justifyContent: "flex-end",
                }}
            >
                <Button
                    type="button"
                    variant="secondary"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? "Saving..." : "Save Category"}
                </Button>
            </div>
        </form>
    );
}