import { useRouter } from "next/router";

const Rooms = () => {
    const router = useRouter();
    return (
        <div>
            <h1>Rooms</h1>
            <button
                onClick={() => {
                    router.push("rooms/42");
                }}>
                show room 42
            </button>
        </div>
    );
};

export default Rooms;
