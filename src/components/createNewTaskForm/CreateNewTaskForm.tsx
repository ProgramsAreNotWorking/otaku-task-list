import Button from "../../utils/button/Button";
import Modal from "../../utils/modal/Modal";
import Input from "../../utils/input/Input";
import { useState } from "react";
import { useFormik } from "formik";
import { task } from "../../customtypes/customTypeTask";
import * as Yup from "yup";
import Task from "../../classes/task";

export default function CreateNewTaskForm(props: createNewTaskFormProps) {
  const [toggleModal, setToggleModal] = useState(false);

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
    onSubmit: (values) => {
      let normalizedString = values.date.replaceAll("-", "/");

      let newTask: Task = new Task(
        values.name,
        values.description,
        normalizedString,
        false
      );

      props.createTaskFunction(newTask);

      closeModal();
    },
    validationSchema: validationSchema,
  });

  const resetForm = () => {
    formik.setValues({ name: "", description: "", date: "" });
  };

  const openModal = () => {
    setToggleModal(true);
  };

  const closeModal = () => {
    setToggleModal(false);
    resetForm();
  };

  return (
    <div>
      <Button onClick={openModal} children="this is the content" />

      {/* here will being the modal*/}
      {toggleModal && (
        <Modal closeModal={closeModal}>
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

            <Button type="submit">Create</Button>
            <Button type="reset" onClick={closeModal}>
              Cancel
            </Button>
          </form>
        </Modal>
      )}
    </div>
  );
}

interface createNewTaskFormProps {
  createTaskFunction: (task: Task) => void;
}
