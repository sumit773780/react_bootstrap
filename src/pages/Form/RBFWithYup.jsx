import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";



const RHFFormYup = () => {
    const [loading, setLoading] = useState(false);

    const schema = yup.object().shape({
        firstName: yup.string().required("Enter first name it's required.")
            .min(3, "It is required to write 3 characters in the first name."),
        lastName: yup.string().required("Enter last name it's required.")
            .min(3, "It is required to write 3 characters in the last name."),

        age: yup.number()
            .typeError("Age must be a number.")
            .required("Age is required.")
            .min(18, "Age must be gerater or equal 18.")
            .max(40, "Age must be less or equal 40."),

        password: yup.string()
            .required("Password is required.")
            .min(6, "Password min 6 characters.")
            .max(10, "Password max 10 characters.")
            .matches(
                /[!@#$%^&*_+\[\]{},]/, "Passowrd must be containe speacial character"
            )
            .test("noSpace", "Password cannot contain spaces.", (value) => {
                if (!value) return true;
                return !value.includes(" ");
            }),

        phone: yup.string()
            .required("Phone number is required.")
            .matches(/^\+?[1-9]\d{9,10}$/, "Enter a valid phone number."),

        email: yup.string()
            .required("Email address is required.")
            .matches(
                /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                "Enter a valid email address."
            ),

        country: yup.string().required("Country is required."),
        state: yup.string().required("State is required."),

        cities: yup.array()
            .min(2, "Select at least two cities.")
            .required("Cities are required."),

        address: yup.string().required("Address is required."),

        zip: yup.string()
            .required("Zip code is required.")
            .matches(/^\+?[1-9]\d{5,5}$/, "Enter valid PIN value."),

        joiningDate: yup.date()
            .typeError("Please select a valid date.")
            .required("Joining date is required.")
            .max(new Date(), "Joining date must be less than today's date."),

        gender: yup.string()
            .required("Please select your gender."),

        hobby: yup.array()
            .required("Hobbies are required.")
            .typeError("Please select at least two hobbies.")
            .min(2, "Please select at least two hobbies."),

        profilePicture: yup.mixed()
            .test("required", "Profile picture is required.", (value) => {
                return value && value.length > 0;
            })
            .test("fileFormat", "Only JPG, PNG and GIF images are allowed.", (value) => {
                if (!value || !value[0]) return false;
                const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
                return allowedTypes.includes(value[0].type);
            })
            .test("fileSize", "File size must be less than 6MB.", (value) => {
                if (!value || !value[0]) return false;
                return value[0].size <= 6 * 1024 * 1024;
            }),

        resume: yup.mixed()
            .test("required", "Please select a file.", (value) => {
                return value && value.length > 0;
            })
            .test("fileFormat", "Only PDF and Word Document files are allowed.", (value) => {
                if (!value || !value[0]) return false;
                const allowedTypes = [
                    "application/pdf",
                    "application/msword",
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                ];
                return allowedTypes.includes(value[0].type);
            })
            .test("fileSize", "File size must be less than 8MB.", (value) => {
                if (!value || !value[0]) return false;
                return value[0].size <= 8 * 1024 * 1024;
            }),

        termsandconditions: yup.bool()
            .oneOf([true], "Terms must be accepted."),
    });

    const defaultValues = {
        firstName: "John",
        lastName: "Doe",
        age: 25,
        password: "Pass12#$",
        phone: "9876543210",
        email: "john@example.com",
        country: "India",
        state: "Gujarat",
        cities: ["Ahmedabad", "Delhi"],
        address: "123 Main Street, Ahmedabad",
        zip: "380001",
        joiningDate: "2024-01-01",
        gender: "Male",
        hobby: ["Drawing", "Singing"],
    };

    const { register, handleSubmit, reset, formState: { errors },
    } = useForm({
        disabled: loading,
        defaultValues,
        resolver: yupResolver(schema),
    });

    const handleOnSubmit = (data) => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            console.log(JSON.stringify(data));
            toast.success("Form submitted successfully!");
            reset({
                firstName: "", lastName: "", age: "", password: "",
                phone: "", email: "", country: "", state: "",
                cities: [], address: "", zip: "", joiningDate: "",
                gender: "", hobby: [],
            });
        }, 1000);
    };

    return (
        <Container className="card shadow-lg pb-4">
            <ToastContainer position="top-right" autoClose={2000} />
            <h2 className="fw-bold mt-4">Registration Validation With Yup</h2>
            <hr />
            <Form onSubmit={handleSubmit(handleOnSubmit)}>
                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="firstName">
                            <Form.Label>First name</Form.Label>
                            <Form.Control type="text" {...register("firstName")} />
                            <div className="text-danger">{errors?.firstName?.message}</div>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="lastName">
                            <Form.Label>Last name</Form.Label>
                            <Form.Control type="text" {...register("lastName")} />
                            <div className="text-danger">{errors?.lastName?.message}</div>
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="age">
                            <Form.Label>Age</Form.Label>
                            <Form.Control type="number" {...register("age")} />
                            <div className="text-danger">{errors?.age?.message}</div>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="password">
                            <Form.Label>Password</Form.Label>
                            <Form.Control type="password" {...register("password")} />
                            <div className="text-danger">{errors?.password?.message}</div>
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="phone">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control type="tel" {...register("phone")} />
                            <div className="text-danger">{errors?.phone?.message}</div>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="email">
                            <Form.Label>Email Address</Form.Label>
                            <Form.Control type="email" {...register("email")} />
                            <div className="text-danger">{errors?.email?.message}</div>
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="country">
                            <Form.Label>Select Country</Form.Label>
                            <Form.Select {...register("country")}>
                                <option value="">Select country</option>
                                <option value="India">India</option>
                                <option value="USA">USA</option>
                                <option value="UK">UK</option>
                            </Form.Select>
                            <div className="text-danger">{errors?.country?.message}</div>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="state">
                            <Form.Label>Select State</Form.Label>
                            <Form.Select {...register("state")}>
                                <option value="">Select state</option>
                                <option value="Gujarat">Gujarat</option>
                                <option value="Maharashtra">Maharashtra</option>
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
                                {...register("cities")}
                            >
                                <option value="Ahmedabad">Ahmedabad</option>
                                <option value="Delhi">Delhi</option>
                                <option value="Somnath">Somnath</option>
                                <option value="Mumbai">Mumbai</option>
                                <option value="Pune">Pune</option>
                            </Form.Select>
                            <small className="text-muted">Hold Ctrl to select multiple</small>
                            <div className="text-danger">{errors?.cities?.message}</div>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="address">
                            <Form.Label>Your Complete Address</Form.Label>
                            <Form.Control as="textarea" rows={4} {...register("address")} />
                            <div className="text-danger">{errors?.address?.message}</div>
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="zip">
                            <Form.Label>Zip/Pin Code</Form.Label>
                            <Form.Control type="text" {...register("zip")} />
                            <div className="text-danger">{errors?.zip?.message}</div>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="joiningDate">
                            <Form.Label>Joining Date</Form.Label>
                            <Form.Control type="date" {...register("joiningDate")} />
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
                                    key={index} inline label={g} id={`yup-${g}`}
                                    type="radio" value={g}
                                    {...register("gender")}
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
                                    key={index} inline label={hobby} id={`yup-${hobby}`}
                                    type="checkbox" value={hobby}
                                    {...register("hobby")}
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
                            <Form.Control type="file" accept=".jpg,.jpeg,.png,.gif" {...register("profilePicture")} />
                            <div className="text-danger">{errors?.profilePicture?.message}</div>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="resume">
                            <Form.Label>Resume</Form.Label>
                            <Form.Control type="file" accept=".pdf,.doc,.docx" {...register("resume")} />
                            <div className="text-danger">{errors?.resume?.message}</div>
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-4" controlId="termsandconditions">
                    <Form.Check
                        type="checkbox"
                        label="Agree to terms and conditions"
                        {...register("termsandconditions")}
                    />
                    <div className="text-danger">{errors?.termsandconditions?.message}</div>
                </Form.Group>

                <Button type="submit" variant="primary" disabled={loading}>
                    {loading &&
                        <><Spinner size="sm" className="me-2" />Submitting...</>
                    }
                    Sumbit
                </Button>
                <Button className="ms-4" variant="outline-danger" type="reset">Clear</Button>
            </Form>
        </Container>
    );
};

export default RHFFormYup;