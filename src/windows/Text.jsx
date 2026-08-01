import React from 'react'
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {WindowControls} from "#components/index.jsx";
import useWindowStore from "#store/window.js";

const Text = () => {
    const { windows } = useWindowStore();
    const data = windows.txtfile.data;

    if (!data) return null;

    const { name, image, subtitle, description } = data;

    return (
        <>
            <div id={"window-header"}>
                <WindowControls target={"txtfile"} />
                <h2 className={"text-sm font-medium"}>{name}</h2>
                <div className={"w-12"} /> {/* Spacer to balance header */}
            </div>

            <div className={"bg-white h-full overflow-y-auto p-6 flex flex-col items-center"}>
                {image && (
                    <img 
                        src={image} 
                        alt={name} 
                        className={"w-32 h-32 object-cover rounded-xl mb-4 shadow-md"} 
                    />
                )}
                
                <h1 className={"text-2xl font-bold text-gray-900 mb-1 text-center"}>{name}</h1>
                
                {subtitle && (
                    <p className={"text-gray-500 font-medium mb-6 text-center"}>{subtitle}</p>
                )}

                <div className={"w-full max-w-2xl space-y-4"}>
                    {Array.isArray(description) ? description.map((paragraph, index) => (
                        <p key={index} className={"text-gray-700 leading-relaxed text-lg"}>
                            {paragraph}
                        </p>
                    )) : (
                        <p className={"text-gray-700 leading-relaxed text-lg"}>{description}</p>
                    )}
                </div>
            </div>
        </>
    )
}

const TextWindow = WindowWrapper(Text, "txtfile");
export default TextWindow;
