import { useFormik } from "formik";
import { useMemo } from "react";
import styles from "./TaskForm.module.css";
import Input from "../../utils/FormElements/Input/Input";
import TextArea from "../../utils/FormElements/TextArea/TextArea";
import Button from "../../utils/Button/Button";
import { TaskFormModel } from "./TaskForm.model";
import Task, { TASKSTATE } from "../../interfaces/task";
import modalService from "../../services/modal/modalService";

function toDateInput(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}

function fromDateInput(value: string): Date | undefined {
  if (!value) return undefined;

  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
}

export default function TaskForm(props: taskFormProps) {
  const model = useMemo(() => new TaskFormModel(props.task), []);

  console.log(model.initialValues);

  const formik = useFormik({
    initialValues: {
      ...model.initialValues,
      state: model.initialValues.state || TASKSTATE.TODO,
    },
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
            className={styles.form_name}
            type="text"
            id="name"
            placeholder="Task name"
            label="Name"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.name}
            onError={
              formik.errors.name && formik.touched.name ? (
                <p>{formik.errors.name}</p>
              ) : (
                <></>
              )
            }
          />

          <TextArea
            id="description"
            label="Description"
            placeholder="Description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.description}
            className={styles.form_description}
            onError={
              formik.errors.description && formik.touched.description ? (
                <p>{formik.errors.description}</p>
              ) : (
                <></>
              )
            }
          />

          <Input
            type="date"
            id="date"
            label="Set date"
            onBlur={formik.handleBlur}
            onChange={(event) =>
              formik.setFieldValue("date", fromDateInput(event.target.value))
            }
            value={formik.values.date ? toDateInput(formik.values.date) : ""}
            onError={
              formik.errors.date && formik.touched.date ? (
                <p>{`${formik.errors.date}`}</p>
              ) : (
                <></>
              )
            }
          />

          <Button className={styles.submit} type="submit" color="primary">
            Create Task
          </Button>
          <Button
            className={styles.exit}
            type="button"
            color="danger"
            shape="circle"
            onClick={() => modalService.close()}
          >
            X
          </Button>
        </form>
      </div>
    </div>
  );
}

interface taskFormProps {
  task?: Task;
}
