import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Select,
  SelectItem,
  addToast,
} from "@heroui/react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { createTeam, updateTeam, updateTeamName } from "../../../services/teamService";
import { getAllUsers } from "../../../services/userService";

const INPUT_STYLES = {
  inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]",
};

const teamSchema = Yup.object().shape({
  name: Yup.string().required("Team name is required"),
  supervisorId: Yup.string().required("Supervisor is required"),
  members: Yup.array().of(Yup.string()).required("Members are required"),
})

interface Props {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  selectedItem?: any
  type: "create" | "edit"
  callBack: () => void
}

const CreateEditTeamModal: React.FC<Props> = ({ 
  isOpen, 
  onOpenChange, 
  selectedItem, 
  type, 
  callBack 
}) => {
  const [loading, setIsLoading] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await getAllUsers();
        setUsers(response);
      } catch (error) {
        console.error("Error fetching users:", error);
        addToast({
          title: "Error",
          description: "Failed to load users.",
          color: "danger",
          variant: "flat",
        });
      }
    };
    if (isOpen) {
      loadUsers();
    }
  }, [isOpen]);

  const initialValuesTeam = {
    name: type === "edit" && selectedItem 
      ? selectedItem.name || "" 
      : "",
    supervisorId: type === "edit" && selectedItem 
      ? selectedItem.supervisorId?._id || "" 
      : "",
    members: type === "edit" && selectedItem 
      ? selectedItem.members.map(m => m._id) 
      : [],
  }

  const handleCreateTeam = async (values: any, { setSubmitting, resetForm }) => {
    setIsLoading(true);
    try {
      const submittedData = {
        ...values,
        supervisorId: values.supervisorId || undefined,
        members: values.members.length > 0 ? values.members : undefined,
      };

      const res = type === "create"
        ? await createTeam(submittedData)
        : await updateTeam(selectedItem?._id, submittedData);

      if (type === "edit") {
        await updateTeamName(selectedItem?._id, {name: submittedData?.name});
      }

      if (res) {
        addToast({
          title: "Successful",
          description: `Team ${values.name} ${type}ed successfully!`,
          color: "success",
          variant: "flat",
        });
        callBack();
        onOpenChange(false);
        resetForm();
        return;
      }
      addToast({
        title: "Error",
        description: `Team ${values.name} ${type}ed unsuccessfully!`,
        color: "danger",
        variant: "flat",
      });

      resetForm();
      onOpenChange(false);
    } catch (error) {
      console.error("Submission error:", error);
      addToast({
        title: "Error",
        description: "An error occurred while processing the team.",
        color: "danger",
        variant: "flat",
      });
    } finally {
      setSubmitting(false);
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="xl">
      <ModalContent className="rounded-[16px] bg-background3">
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-white">
              {type === "create" ? "Create Team" : "Edit Team"}
            </ModalHeader>
            <ModalBody>
              <Formik
                initialValues={initialValuesTeam}
                validationSchema={teamSchema}
                onSubmit={handleCreateTeam}
                enableReinitialize
              >
                {({ errors, touched, setFieldValue }) => (
                  <Form id="team-form" className="w-full grid grid-cols-1 gap-4">
                    <div className="col-span-1">
                      <Field name="name">
                        {({ field }) => (
                          <Input
                            {...field}
                            type="text"
                            label="Team Name"
                            size="md"
                            className="dark"
                            classNames={INPUT_STYLES}
                            onChange={(e) => {
                              field.onChange(e);
                            }}
                          />
                        )}
                      </Field>
                      {errors.name && touched.name ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="name" />
                        </div>
                      ) : null}
                    </div>
                    <div>
                      <Field name="supervisorId">
                        {({ field }) => (
                          <Select
                            {...field}
                            classNames={{
                              base: "w-full dark",
                              trigger: "h-14 !bg-background2 border-1 border-stroke !text-gray1",
                              label: "hidden",
                              listbox: "",
                              popoverContent: "bg-background1",
                            }}
                            className="dark"
                            placeholder="Select Supervisor"
                            selectionMode="single"
                            selectedKeys={field.value ? [field.value] : []}
                            onSelectionChange={(keys) => {
                              const value = Array.from(keys)[0] || "";
                              setFieldValue("supervisorId", value);
                            }}
                          >
                            {
                                users.filter(user => user.userRole === 'Supervisor')
                                .map((user) => (
                                    <SelectItem
                                        key={user._id}
                                        value={user._id}
                                        classNames={{
                                          base: "!bg-background1 !border-b-1 !border-none hover:!bg-background2 !rounded-[6px] !text-gray1",
                                        }}
                                    >
                                        {user.fullName}
                                    </SelectItem>
                                ))
                            }
                          </Select>
                        )}
                      </Field>
                      {errors.supervisorId && touched.supervisorId ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="supervisorId" />
                        </div>
                      ) : null}
                    </div>
                    <div>
                        <Field name="members">
                        {({ field, form }) => {
                            const membersArray = type === 'create'? 
                              Array.isArray(field.value) 
                                ? field.value 
                                : [] : 
                              field.value.map(item => item._id || null)
                            return (
                              <Select
                                  classNames={{
                                    base: "w-full dark",
                                    trigger: "h-14 !bg-background2 border-1 border-stroke !text-gray1",
                                    label: "hidden",
                                    listbox: "",
                                    popoverContent: "bg-background1",
                                  }}
                                  placeholder="Select Members"
                                  selectionMode="multiple"
                                  selectedKeys={field.value}
                                  onSelectionChange={(keys) => {
                                    const values = Array.from(keys);
                                    form.setFieldValue("members", values);
                                  }}
                              >
                                  { type === "create" 
                                    ? users
                                        .filter((user) => user.userRole === "User" && user.teamId == null)
                                        .map((user) => (
                                          <SelectItem
                                            key={user._id}
                                            value={user._id}
                                            classNames={{
                                              base: "!bg-background1 !border-b-1 !border-none hover:!bg-background2 !rounded-[6px] !text-gray1",
                                            }}
                                            >
                                            {user.fullName}
                                          </SelectItem>
                                        )) 
                                    : users
                                      .filter((user) => user.userRole === "User" && user.teamId == selectedItem?._id || user.userRole === "User" && user.teamId === null)
                                      .map((user) => (
                                        <SelectItem
                                          key={user._id}
                                          value={user._id}
                                          classNames={{
                                            base: "!bg-background1 !border-b-1 !border-none hover:!bg-background2 !rounded-[6px] !text-gray1",
                                          }}
                                          >
                                          {user.fullName}
                                        </SelectItem>
                                      ))
                                  }
                              </Select>
                            );
                        }}
                        </Field>
                      {errors.members && touched.members ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="members" />
                        </div>
                      ) : null}
                    </div>
                  </Form>
                )}
              </Formik>
            </ModalBody>
            <ModalFooter>
              {type === "create" ? (
                <Button isLoading={loading} type="submit" form="team-form" color="primary">
                  Create
                </Button>
              ) : type === "edit" ? (
                <Button isLoading={loading} type="submit" form="team-form" color="primary">
                  Update
                </Button>
              ) : null}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default CreateEditTeamModal;