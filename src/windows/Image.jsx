import React from 'react'
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {WindowControls} from "#components/index.jsx";
import useWindowStore from "#store/window.js";

const Image = () => {
    const { windows } = useWindowStore();
    const data = windows.imgfile.data;

    if (!data) return null;

    const { name, imageUrl } = data;

    return (
        <>
            <div id={"window-header"}>
                <WindowControls target={"imgfile"} />
                <h2 className={"text-sm font-medium"}>{name}</h2>
                <div className={"w-12"} /> {/* Spacer to balance header */}
            </div>

            <div className={"bg-white h-full overflow-hidden flex items-center justify-center p-4"}>
                <img 
                    src={imageUrl} 
                    alt={name} 
                    className={"max-w-full max-h-full object-contain shadow-lg"} 
                />
            </div>
        </>
    )
}

const ImageWindow = WindowWrapper(Image, "imgfile");
export default ImageWindow;
