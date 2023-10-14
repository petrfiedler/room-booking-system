import Styles from "./AppLogo.module.css";
import { useRouter } from "next/router";
export const AppLogo = () => {
    const router = useRouter();

    return (
        <section className={Styles.logo} onClick={() => router.push("/")}>
            Rezervátor {/* idk */}
        </section>
    );
};
