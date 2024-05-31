import * as Yup from "yup";
import { useFormik } from "formik";
import Input from "../input/Input";
import Button from "../button/Button";
export default function Form() {
  const validationSchema = Yup.object().shape({
    name: Yup.string().required(),
    date: Yup.string().required(),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      date: "",
    },
    onSubmit: (values) => {},
    validationSchema: validationSchema,
  });

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <Input
          type="text"
          id="name"
          label="Name"
          placeholder="name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
          onError={formik.errors.name}
        />

        <Input
          type="text"
          id="description"
          label="Description"
          placeholder="description"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.description}
        />

        <Input
          type="date"
          id="date"
          label="Date"
          placeholder="date"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.date}
          onError={formik.errors.date}
        />

        <Button type="submit" onClick={() => {}}>
          Submit
        </Button>
      </form>
    </div>
  );
}
interface formProps {
  formularyElements: {};
}
