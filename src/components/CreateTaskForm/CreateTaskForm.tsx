import { useFormik } from "formik";
import { task } from "../../customTypes/task";
import { useContext } from "react";
import { ManageTaskContext } from "../../contexts/taskContext";
import styles from "./CreateTaskForm.module.css";
import Input from "../../utils/FormElements/Input";
import TextArea from "../../utils/FormElements/TextArea";

export default function CreateTaskForm(props: createTaskFormProps) {
  const [addTask, removeTask] = useContext(ManageTaskContext);

  type colorsTask = "#38A3DF"|"#37D162"|"D6D93F"|"CA3333";

  type formParameter = {
    name: string;
    description: string;
    date: string;
    time: string;
  };

  const validate = (value: formParameter) => {
    const errors = {
      name: "",
      description: "",
      date: "",
      time: "",
    };

    if (!value.name) {
      errors.name = "Name is required";
    }
    if (!value.description) {
      errors.description = "Description is required";
    }
    if (!value.time) {
      errors.time = "Time is required";
    }
    if (!value.date) {
      errors.date = "Date is required";
    }

    if (errors.date) return errors;
    if (errors.name) return errors;
    if (errors.description) return errors;
    if (errors.time) return errors;
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      date: "",
      time: "",
      color:"#38A3DF",
      finished: false,
    },
    validate,
    onSubmit: (value) => {
      const newDate = new Date(value.date + " " + value.time);

      const newTask: task = {
        name: value.name,
        description: value.description,
        finished: value.finished,
        date: newDate,
      };

      addTask(newTask);

      props.closeModal(false);
    },
  });

  const modal = () => props.closeModal(false);

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <form className={styles.form} onSubmit={formik.handleSubmit}>
          <Input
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
            onChange={formik.handleChange}
            value={formik.values.date}
            onError={
              formik.errors.date && formik.touched.date ? (
                <p>{formik.errors.date}</p>
              ) : (
                <></>
              )
            }
          />

          <Input
            type="time"
            id="time"
            label="Time"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.time}
            onError={
              formik.errors.time && formik.touched.time ? (
                <p>{formik.errors.time}</p>
              ) : (
                <></>
              )
            }
          />
          <button type="submit">Create Task</button>
        </form>
        <button type="button" onClick={modal}>
          X
        </button>
      </div>
    </div>
  );
}

interface createTaskFormProps {
  closeModal(e: boolean): void;
}
