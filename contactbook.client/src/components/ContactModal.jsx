import { useEffect, useState } from "react";
import Modal from "./Modal";

const ContactModal = ({
    isOpen,
    onClose,
    onSubmit,
    mode,
    contact
}) => {

    const [formData, setFormData] = useState({
        name: "",
        phoneNumber: "",
        jobTitle: "",
        birthDate: ""
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {

        if (mode === "edit" && contact) {
            setFormData({
                name: contact.name || "",
                phoneNumber: contact.phoneNumber || "",
                jobTitle: contact.jobTitle || "",
                birthDate: contact.birthDate
                    ? contact.birthDate.substring(0, 10)
                    : ""
            });
        }

        if (mode === "create") {
            setFormData({
                name: "",
                phoneNumber: "",
                jobTitle: "",
                birthDate: ""
            });
        }

    }, [mode, contact]);

    const validate = () => {

        const newErrors = {};

        if (formData.name.trim().length < 2) {
            newErrors.name = "Minimum of 2 characters";
        }

        const phoneRegex = /^\+?[0-9]{10,15}$/;

        if (!phoneRegex.test(formData.phoneNumber)) {
            newErrors.phoneNumber = "Invalid number";
        }

        if (!formData.jobTitle.trim()) {
            newErrors.jobTitle = "Input job title";
        }

        if (!formData.birthDate) {
            newErrors.birthDate = "Input Birth Date";
        }
        else if (
            new Date(formData.birthDate) > new Date()
        ) {
            newErrors.birthDate =
                "The date of birth cannot be in the future";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate()) return;

        await onSubmit(formData);

        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
        >

            <h2>
                {
                    mode === "create"
                        ? "Creation Contact"
                        : "Edit Contact"
                }
            </h2>

            <form onSubmit={handleSubmit}>

                <div style={styles.field}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    {
                        errors.name &&
                        <p style={styles.error}>
                            {errors.name}
                        </p>
                    }
                </div>

                <div style={styles.field}>
                    <input
                        type="text"
                        name="phoneNumber"
                        placeholder="Number"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    {
                        errors.phoneNumber &&
                        <p style={styles.error}>
                            {errors.phoneNumber}
                        </p>
                    }
                </div>

                <div style={styles.field}>
                    <input
                        type="text"
                        name="jobTitle"
                        placeholder="Job Title"
                        value={formData.jobTitle}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    {
                        errors.jobTitle &&
                        <p style={styles.error}>
                            {errors.jobTitle}
                        </p>
                    }
                </div>

                <div style={styles.field}>
                    <input
                        type="date"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    {
                        errors.birthDate &&
                        <p style={styles.error}>
                            {errors.birthDate}
                        </p>
                    }
                </div>

                <button
                    type="submit"
                    style={styles.submitButton}
                >
                    {
                        mode === "create"
                            ? "Create"
                            : "Save"
                    }
                </button>

            </form>

        </Modal>
    );
};

const styles = {

    field: {
        marginBottom: "15px"
    },

    input: {
        width: "100%",
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "16px",
        boxSizing: "border-box"
    },

    error: {
        color: "red",
        fontSize: "14px",
        marginTop: "5px"
    },

    submitButton: {
        width: "100%",
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#4CAF50",
        color: "white",
        fontSize: "16px",
        cursor: "pointer"
    }
};

export default ContactModal;
