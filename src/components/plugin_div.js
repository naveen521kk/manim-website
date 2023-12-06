import * as React from "react";
import * as styles from "./plugin_div.module.scss";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPython} from "@fortawesome/free-brands-svg-icons";
import {faHome} from "@fortawesome/free-solid-svg-icons";
import {Link} from "gatsby";
import cn from "classnames";

export default function PluginDiv({element, name, summary, current, location}) {
    // let date1 = element.urls[0].upload_time_iso_8601;
    return (
        <li className={styles.liList}>
            <Link to={`/plugins/${name}${location.search}`} aria-current={current}>
                <div className={cn(
                    styles.pluginInfoDiv,
                    {[styles.currentPlugin]: current}
                )}>
                    <div className={styles.pluginTitleDiv}>
                        <h4 className={styles.pluginTitle}>
                            {name}
                        </h4>
                        {/* show python versions maybe? */}
                    </div>
                    <p className={styles.pluginDescription}>
                        {summary || "No description provided."}
                    </p>
                </div>
            </Link>
        </li>
    );
}
