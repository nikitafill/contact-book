import Modal from "./Modal";

const DeleteModal = ({
    isOpen,
    onClose,
    onConfirm,
    contact
}) => {

    const handleDelete = async () => {

        await onConfirm(contact.id);

        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
        >

            <h2>
                Deleting contact
            </h2>

            <p>
                Are you sure you want to delete?
            </p>

            <h3>
                {contact?.name}
            </h3>

            <div style={styles.buttons}>

                <button
                    style={styles.cancelButton}
                    onClick={onClose}
                >
                    Cancel
                </button>

                <button
                    style={styles.deleteButton}
                    onClick={handleDelete}
                >
                    Delete
                </button>

            </div>

        </Modal>
    );
};

const styles = {

    buttons: {
        display: "flex",
        gap: "10px",
        marginTop: "20px"
    },

    cancelButton: {
        flex: 1,
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#ccc",
        cursor: "pointer"
    },

    deleteButton: {
        flex: 1,
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#f44336",
        color: "white",
        cursor: "pointer"
    }
};

export default DeleteModal;
