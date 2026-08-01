import {navIcons, navLinks} from "#constants/index.js";
import dayjs from "dayjs";
import useWindowStore from "#store/window.js";


const Navbar = () => {

    const { openWindow } = useWindowStore();

    return (
        <nav>
            <div>
                <img src={"/images/logo.svg"}/>
                <p className="font-bold">Pritam's Portfolio</p>

                <ul>
                    {navLinks.map(({ id, name, type}) => (
                        <li key={id} className={"cursor-pointer"} onClick={() => openWindow(type)}>{name}</li>
                    ))}
                </ul>
            </div>

            <div>
                <ul>
                    {navIcons.map(({ id, img }) => (
                        <li key={id}>
                            <img src={img} alt={`icon-${id}`} />

                        </li>
                    ))}
                </ul>

                <time>{dayjs().format('ddd MMM D h:mm A')}</time>
            </div>
        </nav>
    )
}
export default Navbar
