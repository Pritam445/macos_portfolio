import React from 'react'
import {WindowControls} from "#components/index.jsx";
import {Search} from "lucide-react";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {locations} from "#constants/index.js";
import useLocationStore from "#store/location.js";
import clsx from "clsx";
import useWindowStore from "#store/window.js";

const Finder = () => {

    const { openWindow } = useWindowStore();

    const { activeLocation, setActiveLocation } = useLocationStore();

    const renderList = (name,items) => (
        <div>
            <h3>{name}</h3>

            <ul className={"space-y-1"}>
                {items.map((item) => (
                    <li key={item.id}>
                        <button
                            onClick={() => setActiveLocation(item)}
                            className={clsx(
                                "flex items-center gap-2 px-3 py-2 rounded-md transition-colors w-full text-left",
                                item.id === activeLocation.id ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:bg-gray-200"
                            )}
                        >
                            <img src={item.icon} alt={item.name} className={"w-4"} />
                            <p className={"text-sm font-medium truncate"}>{item.name}</p>
                        </button>
                    </li>
                ))};
            </ul>
        </div>
    )


    function openItem(item) {

        if(item.fileType === "pdf") {
            return openWindow("resume");
        }

        if(item.kind === "folder") {
            return setActiveLocation(item);

        }

        if(['fig', 'url'].includes(item.fileType) && item.href) {
            return window.open(item.href, "_blank");
        }

        if(item.fileType === "txt") {
            return openWindow("txtfile", item);
        }

        if(item.fileType === "img") {
            return openWindow("imgfile", item);
        }

        openWindow(`${item.fileType}${item.kind}`, item)

    }

    return (
        <>
            <div id={"window-header"}>
                <WindowControls target={"finder"} />
                <Search className={"icon"} />
            </div>

            <div className={"flex bg-white h-full"}>
               <div className={"sidebar"}>

                   {renderList("Favourite",Object.values(locations))}
                   {renderList("Work",locations.work.children)}

               </div>

            <ul className={"content"}>
                {
                    activeLocation?.children.map((item) => (
                        <li key={item.id} className={item.position}>
                            <button
                                onClick={() => openItem(item)}
                                className={"flex flex-col items-center gap-3 group focus:outline-none"}
                            >
                                <img src={item.icon} alt={item.name} className={"cursor-pointer object-contain object-center size-16 group-hover:scale-105 group-focus:scale-105 transition-transform"} />
                                <p className={"cursor-pointer text-sm text-center font-medium w-40 group-focus:bg-blue-500 group-focus:text-white group-focus:ring-2 group-focus:ring-blue-300 rounded px-1 transition-all"}>{item.name}</p>
                            </button>
                        </li>
                    ))
                }
            </ul>
            </div>


        </>
    )
}

const FinderWindow = WindowWrapper(Finder, "finder");
export default FinderWindow;
