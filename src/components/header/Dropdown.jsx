import MenuItems from "./MenuItems";

export default function Dropdown({ submenus, dropdown }) {
    return (
        <ul className={`dropdown ${dropdown ? "show" : ""}`}>
            {submenus.map((submenu, index) => (
                <MenuItems items={submenu} key={index} showArrow={false}/>
            ))}
        </ul>
    );
}