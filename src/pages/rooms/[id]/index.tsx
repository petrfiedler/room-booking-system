import { useRouter } from "next/router";

const Room = () => {
    const router = useRouter();
    const { id } = router.query;
    return (
        <div>
            <h1>Room id {id}</h1>
        </div>
    );
};

export default Room;
