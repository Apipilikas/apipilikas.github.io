import { Link } from "react-router-dom"
import { pages, PageProps } from "../../pages/config"
import AnimatedTranslatedText from "../AnimatedTranslatedText";
import './NavigationBarStyles.scss'

export default function NavigationBar({onClick} : {onClick? : (page : PageProps) => void}) {

    const renderedPages = pages.map(page => <li><Link onClick={() => onClick?.(page)} to={page.to}><AnimatedTranslatedText translationKey={page.translationKey}/></Link></li>)

    return (
        <nav id="navigation-bar">
            <ul>
                {renderedPages}
            </ul>
        </nav>
    )
}