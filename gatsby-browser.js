import React from "react";

import App from "./src/components/App";
import "./src/global.scss"

export const wrapRootElement = ({element}) => {
    return <App>{element}</App>;
};
