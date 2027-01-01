import { useFormik } from "formik";
import { useMemo } from "react";
import styles from "./ConfForm.module.css";
import Input from "../../utils/FormElements/Input/Input";
import Button from "../../utils/Button/Button";
import modalService from "../../services/modal/modalService";
import configurationForm from "../../interfaces/confForm";

export default function ConfForm({ confFormModel }: confFormProps) {
  const model = useMemo(() => confFormModel, []);

  const formik = useFormik({
    initialValues: model.initialValues,
    validate: (value) => model.validate(value),
    onSubmit: async (value) => {
      await model.submit(value);

      modalService.close();
    },
  });

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <form className={styles.form} onSubmit={formik.handleSubmit}>
          <Input
            className={styles.field}
            type="text"
            id="username"
            placeholder="Username"
            label="Username"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.username}
            onError={
              formik.errors.username && formik.touched.username ? (
                <p className={styles.error}>{formik.errors.username}</p>
              ) : (
                <></>
              )
            }
          />

          <div className={styles.field}>
            <label htmlFor="background">Background</label>
            <input
              className={styles.file_input}
              type="file"
              id="background"
              name="background"
              accept="image/*"
              onBlur={formik.handleBlur}
              onChange={(event) =>
                formik.setFieldValue(
                  "background",
                  event.target.files?.[0] ?? null
                )
              }
            />
            {formik.values.background ? (
              <p className={styles.file_name}>
                {formik.values.background.name}
              </p>
            ) : (
              <></>
            )}
            {formik.errors.background && formik.touched.background ? (
              <p className={styles.error}>{formik.errors.background}</p>
            ) : (
              <></>
            )}
          </div>

          <Button className={styles.save} type="submit" color="primary">
            Save
          </Button>
        </form>
      </div>
    </div>
  );
}

interface confFormProps {
  confFormModel: configurationForm;
}
