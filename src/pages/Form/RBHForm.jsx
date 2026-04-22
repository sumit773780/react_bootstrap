import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";

const defaultValues = {
    firstName: "Sumit",
    lastName: "Baghel",
    age: 25,
    password: "Sumit@123",
    phone: "7737802844",
    email: "baghelsumit133@example.com",
    country: "India",
    state: "Gujarat",
    cities: ["Ahmedabad", "Delhi"],
    address: "sunder colony, Dholpur",
    zip: "328001",
    joiningDate: "2024-01-01",
    gender: "Male",
    hobby: ["Drawing", "Singing"],
};

const RHFForm = () => {
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ defaultValues });

    const handleOnSubmit = (data) => {
        console.log(JSON.stringify(data));
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success("Form submitted successfully!");
            reset({
                firstName: "", lastName: "", age: "", password: "",
                phone: "", email: "", country: "", state: "",
                cities: [], address: "", zip: "", joiningDate: "",
                gender: "", hobby: [],
            });
        }, 2000);
    };

    return (
        <Container className="pb-4 card shadow-lg">
            <ToastContainer position="top-right" autoClose={2000} />
            <h2 className="fw-bold mt-4">Form Validation With React Hook Form</h2>
            <hr />
            <Form onSubmit={handleSubmit(handleOnSubmit)}>
                <fieldset disabled={loading}>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="firstName">
                                <Form.Label>First name</Form.Label>
                                <Form.Control
                                    type="text"
                                    {...register("firstName", {
                                        required: "Enter First name It's required.",
                                        minLength: { value: 4, message: "It is required to write 4 characters in the first name.." },
                                        maxLength: { value: 18, message: "Age must be gerater or equal 18." },
                                        // min: { value: 3, message: "It is required to write 3 characters in the first name." },
                                    })}
                                />
                                <div className="text-danger">{errors?.firstName?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="lastName">
                                <Form.Label>Last name</Form.Label>
                                <Form.Control
                                    type="text"
                                    {...register("lastName", {
                                        required: "Last name is required.",
                                        min: "It is required to write 3 characters in the last name."
                                    })}
                                />
                                <div className="text-danger">{errors?.lastName?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="age">
                                <Form.Label>Age</Form.Label>
                                <Form.Control
                                    type="number"
                                    {...register("age", {
                                        required: "Age is required.",
                                        min: { value: 18, message: "Age must be gerater or equal 18." },
                                        max: { value: 40, message: "Age must be less or equal 40." },
                                    })}
                                />
                                <div className="text-danger">{errors?.age?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="password">
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    {...register("password", {
                                        required: "Password is required.",
                                        minLength: { value: 6, message: "Password min 6 characters." },
                                        maxLength: { value: 10, message: "Password max 10 characters." },
                                        validate: (value) =>
                                            !value.includes(" ") || "Password cannot contain spaces.",
                                    })}
                                />
                                <div className="text-danger">{errors?.password?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="phone">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control
                                    type="tel"
                                    {...register("phone", {
                                        required: "Phone number is required.",
                                        pattern: {
                                            value: /^\+?[1-9]\d{9,10}$/,
                                            message: "Enter a valid phone number.",
                                        },
                                    })}
                                />
                                <div className="text-danger">{errors?.phone?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="email">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control
                                    type="email"
                                    {...register("email", {
                                        required: "Email is required.",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Please enter a valid email address.",
                                        },
                                    })}
                                />
                                <div className="text-danger">{errors?.email?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="country">
                                <Form.Label>Select Country</Form.Label>
                                <Form.Select
                                    {...register("country", {
                                        required: "Country is required.",
                                    })}
                                >
                                    <option value="">Select country</option>
                                    <option value="India">India</option>
                                    <option value="USA">Russia</option>
                                    <option value="UK">Italy</option>
                                </Form.Select>
                                <div className="text-danger">{errors?.country?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="state">
                                <Form.Label>Select State</Form.Label>
                                <Form.Select
                                    {...register("state", {
                                        required: "State is required.",
                                    })}
                                >
                                    <option value="">Select state</option>
                                    <option value="Gujarat">Rajasthan</option>
                                    <option value="Maharashtra">UttarPradesh</option>
                                    <option value="Delhi">Delhi</option>
                                </Form.Select>
                                <div className="text-danger">{errors?.state?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="cities">
                                <Form.Label>Select Preferred Cities</Form.Label>
                                <Form.Select
                                    multiple
                                    style={{ height: "120px" }}
                                    {...register("cities", {
                                        validate: (value) =>
                                            value.length >= 2 || "Select at least two cities.",
                                    })}
                                >
                                    <option value="Ahmedabad">Ahmedabad</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Somnath">Somnath</option>
                                    <option value="Mumbai">Mumbai</option>
                                    <option value="Pune">Pune</option>
                                </Form.Select>
                                <small className="text-info">Hold Ctrl to select multiple</small>
                                <div className="text-danger">{errors?.cities?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="address">
                                <Form.Label>Your Complete Address</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={4}
                                    {...register("address", {
                                        required: "Address is required.",
                                    })}
                                />
                                <div className="text-danger">{errors?.address?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="zip">
                                <Form.Label>Zip/Pin Code</Form.Label>
                                <Form.Control
                                    type="text"
                                    {...register("zip", {
                                        required: "Zip code is required.",
                                        pattern: {
                                            value: /^\+?[1-9]\d{5,5}$/,
                                            message: "Enter valid PIN value.",
                                        },
                                    })}
                                />
                                <div className="text-danger">{errors?.zip?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="joiningDate">
                                <Form.Label>Joining Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    {...register("joiningDate", {
                                        required: "Joining date is required.",
                                        validate: (value) => {
                                            const today = new Date();
                                            const selectedDate = new Date(value);
                                            return (
                                                selectedDate < today ||
                                                "Joining date must be less than today's date."
                                            );
                                        },
                                    })}
                                />
                                <div className="text-danger">{errors?.joiningDate?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="gender">
                                <Form.Label>Gender</Form.Label>
                                <br />
                                {["Male", "Female", "Transgender"].map((g, index) => (
                                    <Form.Check
                                        key={index}
                                        inline
                                        label={g}
                                        id={g}
                                        type="radio"
                                        value={g}
                                        {...register("gender", {
                                            required: "Please select your gender.",
                                        })}
                                    />
                                ))}
                                <div className="text-danger">{errors?.gender?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="hobby">
                                <Form.Label>Hobbies</Form.Label>
                                <br />
                                {["Drawing", "Singing", "Dancing"].map((hobby, index) => (
                                    <Form.Check
                                        key={index}
                                        inline
                                        label={hobby}
                                        id={hobby}
                                        type="checkbox"
                                        value={hobby}
                                        {...register("hobby", {
                                            validate: (value) =>
                                                value.length >= 2 || "Select at least two hobbies.",
                                        })}
                                    />
                                ))}
                                <div className="text-danger">{errors?.hobby?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col md={6}>
                            <Form.Group controlId="profilePicture">
                                <Form.Label>Profile Picture</Form.Label>
                                <Form.Control
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.gif"
                                    {...register("profilePicture", {
                                        required: "Profile picture is required.",
                                        validate: {
                                            acceptedFormats: (value) => {
                                                if (!value || value.length === 0) return true;
                                                const file = value[0];
                                                const acceptedFormatList = ["image/jpeg", "image/png", "image/gif"];
                                                return (
                                                    acceptedFormatList.includes(file.type) ||
                                                    "Only JPG, PNG and GIF images are allowed."
                                                );
                                            },
                                            fileSize: (value) => {
                                                if (!value || value.length === 0) return true;
                                                const file = value[0];
                                                const maxSize = 6 * 1024 * 1024;
                                                return (
                                                    file.size <= maxSize ||
                                                    "File size must be less than 6MB."
                                                );
                                            },
                                        },
                                    })}
                                />
                                <div className="text-danger">{errors?.profilePicture?.message}</div>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group controlId="resume">
                                <Form.Label>Resume</Form.Label>
                                <Form.Control
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    {...register("resume", {
                                        required: "Resume is required.",
                                        validate: {
                                            acceptedFormats: (value) => {
                                                if (!value || value.length === 0) return true;
                                                const file = value[0];
                                                const acceptedFormatList = [
                                                    "application/pdf",
                                                    "application/msword",
                                                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                                                ];
                                                return (
                                                    acceptedFormatList.includes(file.type) ||
                                                    "Only PDF or Word Document allowed."
                                                );
                                            },
                                            fileSize: (value) => {
                                                if (!value || value.length === 0) return true;
                                                const file = value[0];
                                                const maxSize = 8 * 1024 * 1024;
                                                return (
                                                    file.size <= maxSize ||
                                                    "File size must be less than 8MB."
                                                );
                                            },
                                        },
                                    })}
                                />
                                <div className="text-danger">{errors?.resume?.message}</div>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Form.Group className="mb-4" controlId="termsandconditions">
                        <Form.Check
                            type="checkbox"
                            label="Agree to terms and conditions"
                            {...register("termsandconditions", {
                                required: "You must agree to terms and conditions.",
                            })}
                        />
                        <div className="text-danger">{errors?.termsandconditions?.message}</div>
                    </Form.Group>

                    <Button type="submit" variant="primary" disabled={loading}>
                        {loading ? (
                            <><Spinner size="sm" className="me-2" />Submitting...</>
                        ) : (
                            "Submit form"
                        )}
                    </Button>
                    <Button type="reset" className="ms-3" variant="danger">Clear</Button>
                </fieldset>
            </Form>
        </Container>
    );
};

export default RHFForm;