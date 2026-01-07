import type { ReactNode } from "react";
import { useForm, type FieldValues } from "react-hook-form";
import { submitForm } from "../utils/helper";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const FormPage = () => {
  const { register, formState, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { errors, isSubmitting } = formState;

  const onSubmit = async (data: FieldValues) => {
    try {
      await submitForm(data);
      navigate("/success");
    } catch (error: any) {
      console.error("ERROR:", error);
    }
  };

  return (
    <form
      className="border bg-purple-50 border-gray-200 rounded-b-lg flex flex-col gap-2 pb-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col items-center justify-center gap-2 w-full min-h-32 bg-purple-700 rounded-t-lg p-3">
        <h1 className="lg:text-2xl text-xl text-white">Service form</h1>
        <p className="text-center text-white text-xs lg:text-sm">
          Welcome to themystic tech, Kindly fill out the form to let us know how
          we may be of service to you?
        </p>
      </div>

      <div className="p-5 lg:grid lg:grid-cols-2 gap-3">
        <Col>
          <Row>
            <Label label="Name" />
            {errors?.name?.message?.toString() ? (
              <ErrorTxt err={errors?.name?.message?.toString()} />
            ) : null}
          </Row>
          <Container>
            <input
              className="text-input"
              {...register("name", {
                required: "Kindly enter your full name",
              })}
              type="text"
              placeholder="John Doe"
            />
          </Container>
        </Col>

        <Col>
          <Row>
            <Label label="Email" />
            {errors?.email?.message?.toString() ? (
              <ErrorTxt err={errors?.email?.message?.toString()} />
            ) : null}
          </Row>
          <Container>
            <input
              className="text-input"
              {...register("email", {
                required: "Kindly enter your email address",
                pattern: {
                  value: emailRegex,
                  message: "Please enter a valid email address",
                },
              })}
              type="email"
              placeholder="your-email@domain.com"
            />
          </Container>
        </Col>
        <Col>
          <Row>
            <Label label="Telephone" />
            {errors?.phone?.message?.toString() ? (
              <ErrorTxt err={errors?.phone?.message?.toString()} />
            ) : null}
          </Row>
          <Container>
            <input
              className="text-input"
              {...register("phone", {
                required: "Kindly enter your Telephone number",
                min: {
                  value: 10,
                  message: "Telephone must be at least 10 characters long",
                },
                // max: {
                //   value: 15,
                //   message: "Telephone must be at most 15 characters long",
                // },
              })}
              placeholder="234 80 92****"
              type="number"
            />
          </Container>
        </Col>
        <Col>
          <Row>
            <Label label="Offer price" />
            {errors?.price?.message?.toString() ? (
              <ErrorTxt err={errors?.price?.message?.toString()} />
            ) : null}
          </Row>
          <Container>
            <input
              className="text-input"
              {...register("price", {
                required: "Kindly enter Your price offer",
                min: {
                  value: 100,
                  message: "Minimum price is $100",
                },
              })}
              type="number"
              placeholder="5000"
            />
          </Container>
        </Col>
        <Col>
          <Row>
            <Label label="Description" />
            {errors?.message?.message?.toString() ? (
              <ErrorTxt err={errors?.message?.message?.toString()} />
            ) : null}
          </Row>
          <Container>
            <textarea
              className="text-input"
              {...register("message", {
                required:
                  "Kindly enter your request in a very descriptive manner",
              })}
              rows={4}
              cols={4}
              placeholder="Message description"
            />
          </Container>
        </Col>
      </div>
      <div className="px-5">
        <button
          className=" px-4 py-2 text-purple-50 bg-purple-600 w-full  rounded-lg"
          type="submit"
        >
          {isSubmitting ? "submitting...." : "Submit"}
        </button>
      </div>
    </form>
  );
};

export default FormPage;

const Col = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex flex-col items-start gap-2 focus-within:text-purple-700">
      {children}
    </div>
  );
};
const Row = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex  items-center justify-between gap-2 max-w-2xl w-full">
      {children}
    </div>
  );
};

const Label = ({ label }: { label: string }) => {
  return <label className="tex-sm font-bold">{label}</label>;
};
const ErrorTxt = ({ err }: { err: string }) => {
  return <p className="text-xs text-red-600 font-bold">{err}</p>;
};

const Container = ({ children }: { children: ReactNode }) => {
  return <div className="input-container mb-4 lg:mb-0">{children}</div>;
};
