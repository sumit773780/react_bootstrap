import { Image, OverlayTrigger, Tooltip } from "react-bootstrap";
import ellipse from "./../../assets/image/Ellipse10.svg";
import ellipse11 from "./../../assets/image/Ellipse11.svg";
import ellipse12 from "./../../assets/image/Ellipse12.svg";
import ellipse13 from "./../../assets/image/Ellipse13.png";
import './../../assets/css/rbimage.css';

const RBImages = () => {
    const users = [
        { id: 1, name: "Radhika", image: ellipse },
        { id: 2, name: "Rahul", image: ellipse11 },
        { id: 3, name: "Amit", image: ellipse12 },
        { id: 4, name: "Rohit", image: ellipse13 },
    ];

    return (
        <div className="container mt-4">

            <h4>Avatar With Name</h4>

            {users.slice(0, 2).map((user) => (
                <div key={user.id} className="d-flex align-items-center mb-3">
                    <Image
                        src={user.image}
                        roundedCircle
                        width={40}
                        height={40}
                        className="me-2"
                    />
                    <span>{user.name}</span>
                </div>
            ))}

            <h4 className="mt-4">Avatar Sizes</h4>

            <div className="d-flex gap-3 align-items-center">
                <Image src={ellipse} roundedCircle width={35} />
                <Image src={ellipse11} roundedCircle width={55} />
                <Image src={ellipse12} roundedCircle width={75} />
                <Image src={ellipse11} roundedCircle width={95} />
            </div>

            <h4 className="mt-4">Avatar Group</h4>

            <div className="avatar-group">
                {users.map((user) => (
                    <OverlayTrigger
                        key={user.id}
                        placement="bottom"
                        overlay={<Tooltip>{user.name}</Tooltip>}
                    >
                        <Image
                            src={user.image}
                            className="avatar-img"
                        />
                    </OverlayTrigger>
                ))}
            </div>

        </div>
    );
};

export default RBImages;