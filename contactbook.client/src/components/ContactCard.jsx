const ContactCard = ({
    contact,
    isSelected,
    onClick
}) => {

    return (
        <div
            onClick={onClick}
            style={{
                ...styles.card,
                ...(isSelected ? styles.selected : {})
            }}
        >
            <h3 style={styles.name}>
                {contact.name}
            </h3>

            <p style={styles.phone}>
                {contact.phoneNumber}
            </p>
        </div>
    );
};

const styles = {

    card: {
        padding: "15px",
        borderRadius: "10px",
        backgroundColor: "#fafafa",
        marginBottom: "10px",
        cursor: "pointer",
        border: "2px solid transparent"
    },

    selected: {
        border: "2px solid #4CAF50",
        backgroundColor: "#f0fff0"
    },

    name: {
        margin: 0,
        marginBottom: "5px",
        fontSize: "18px"
    },

    phone: {
        margin: 0,
        color: "#666"
    }
};

export default ContactCard;
