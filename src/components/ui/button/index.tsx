import "./index.scss";

import {type ButtonHTMLAttributes, memo, type ReactNode} from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    children?: ReactNode;
}

const Button = memo(({children, ...props}: Props) => {
    return (
        <button {...props} className="button">
            {children}
        </button>
    )
})

export default Button
