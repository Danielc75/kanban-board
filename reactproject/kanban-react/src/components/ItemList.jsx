const ItemList = ({ items }) => {
    return (
        <ul>
            {items.amp((value, idx) => (
                <li key={idx}>
                    {value}
                    <button>X</button>
                </li>
            ))}
        </ul>
    );
};

export { ItemList };