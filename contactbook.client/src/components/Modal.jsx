const Modal = ({
    isOpen,
    onClose,
    children
}) => {

    if (!isOpen) return null;

    return (
        <div style={styles.overlay}>

            <div style={styles.modal}>

                <button
                    style={styles.closeButton}
                    onClick={onClose}
                >
                    X
                </button>

                {children}

            </div>

        </div>
    );
};

const styles = {

    overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000
    },

    modal: {
        width: "400px",
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "25px",
        position: "relative"
    },

    closeButton: {
        position: "absolute",
        top: "10px",
        right: "15px",
        border: "none",
        background: "none",
        fontSize: "24px",
        cursor: "pointer"
    }
};

export default Modal;
