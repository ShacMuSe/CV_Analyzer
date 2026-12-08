interface Props {
    title: string;
    items: string[];
}

function SkillsList({ title, items }: Props) {
    return (
        <div>
            <h3>{title}</h3>

            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default SkillsList;