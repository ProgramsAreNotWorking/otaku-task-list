import { useFormik } from "formik";
import { task } from "../../customTypes/task";
import { useContext } from "react";
import styles from "./TaskForm.module.css";
import Input from "../../utils/FormElements/Input/Input";
import TextArea from "../../utils/FormElements/TextArea/TextArea";
import { color } from "../../customTypes/color";
import Button from "../../utils/Button/Button";
import { getRandomNumber } from "../../functions/getRandomNumber";

export default function TaskForm(props: taskFormProps) {

  type validationParameters = {
    name: string;
    description: string;
    date: string;
    time: string;
  };

  const validate = (value: validationParameters) => {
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
      color: "#38A3DF" as color,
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
        color: value.color,
        ID: getRandomNumber(),
      };

      //addTask(new Task(newTask));

      props.closeModal(false);
    },
  });

  const modal = () => {
    props.closeModal(false);
  };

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
          <Button className={styles.submit} type="submit" color="primary">
            Create Task
          </Button>
          <Button
            className={styles.exit}
            type="button"
            color="danger"
            shape="circle"
            onClick={() => props.closeModal(false)}
          >
            X
          </Button>
        </form>
      </div>
    </div>
  );
}

interface taskFormProps {
  closeModal(e: boolean): void;
}
