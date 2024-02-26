import { useFormik } from "formik";
import { task } from "../../customTypes/task";
import { useContext } from "react";
import { ManageTaskContext } from "../../contexts/taskContext";
import styles from "./CreateTaskForm.module.css";

export default function CreateTaskForm(props: createTaskFormProps) {
  const [addTask, removeTask] = useContext(ManageTaskContext);

  type formParameter = {
    name: string;
    description: string;
    date: string;
    time: string;
  };

  const validate = (value:formParameter) => {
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

    if(errors.date) return errors;
    if(errors.name) return errors;
    if(errors.description) return errors;
    if(errors.time) return errors;
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      date: "",
      time: "",
      finished: false,
    },validate,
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
    }
  });

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <form onSubmit={formik.handleSubmit}>
          <label htmlFor="name">Name</label>
          {formik.errors.name ? <p>{formik.errors.name}</p> : <></>}
          <input
            type="text"
            name="name"
            id="name"
            placeholder="task name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
          />

          <label htmlFor="description">Description</label>
          {formik.errors.finished ? <p>debes manejar el finished</p> : <></>}
          {formik.errors.description ? (
            <p>{formik.errors.description}</p>
          ) : (
            <></>
          )}
          <textarea
            name="description"
            id="description"
            placeholder="Description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.description}
          ></textarea>

          <label htmlFor="date">Date</label>
          {formik.errors.date ? <p>{formik.errors.date}</p> : <></>}
          <input
            type="date"
            name="date"
            id="date"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.date}
          />

          <label htmlFor="time">Time</label>
          <input
            type="time"
            name="time"
            id="time"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.time}
          />
          <button type="submit">Create Task</button>
        </form>
      </div>
    </div>
  );
}

interface createTaskFormProps {
  closeModal(e: boolean): void;
}
