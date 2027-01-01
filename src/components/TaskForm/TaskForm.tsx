import { useFormik } from "formik";
import React, { ReactElement, useMemo } from "react";
import styles from "./TaskForm.module.css";
import Input from "../../utils/FormElements/Input/Input";
import TextArea from "../../utils/FormElements/TextArea/TextArea";
import Button from "../../utils/Button/Button";
import Task, { TASKSTATE } from "../../interfaces/task";
import modalService from "../../services/modal/modalService";
import TaskFormModel from "../../interfaces/taskform";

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

export default function TaskForm({
  task,
  taskFormModel,
  submitButton,
  resetButton,
}: taskFormProps) {
  const model = useMemo(() => taskFormModel, []);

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
    onReset: async (value) => {
      await model.reset(value);

      modalService.close();
    },
  });

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <form
          className={styles.form}
          onReset={formik.handleReset}
          onSubmit={formik.handleSubmit}
        >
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
                <p className={styles.error}>{formik.errors.name}</p>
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
                <p className={styles.error}>{formik.errors.description}</p>
              ) : (
                <></>
              )
            }
          />

          <Input
            className={styles.form_date}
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
                <p className={styles.error}>{`${formik.errors.date}`}</p>
              ) : (
                <></>
              )
            }
          />

          <div className={styles.form_state}>
            <label htmlFor="state">State</label>
            <label className={styles.checkbox_state}>
              <input
                type="checkbox"
                id="state"
                name="state"
                checked={formik.values.state === TASKSTATE.FINISHED}
                onChange={(event) =>
                  formik.setFieldValue(
                    "state",
                    event.target.checked ? TASKSTATE.FINISHED : TASKSTATE.TODO,
                  )
                }
                onBlur={formik.handleBlur}
              />
              Finished
            </label>
            {formik.errors.state ? (
              <p className={styles.error}>{formik.errors.state}</p>
            ) : (
              <></>
            )}
          </div>

          <div className={styles.actions}>
            <div className={styles.button_container}>
              {submitButton}
              {resetButton}
            </div>

            <Button
              className={styles.exit}
              type="button"
              color="danger"
              shape="circle"
              size="sm"
              onClick={() => modalService.close()}
            >
              X
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface taskFormProps {
  taskFormModel: TaskFormModel;
  task?: Task;
  submitButton?: React.ReactElement;
  resetButton?: React.ReactElement;
}
