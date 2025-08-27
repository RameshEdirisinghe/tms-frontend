import React, { useState, useEffect } from "react"
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Input,
    Textarea,
    addToast,
    Select,
    SelectItem,
} from "@heroui/react"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import {
  addProject,
  addTeamsToProject,
  updateProject,
} from "../../../services/projectService"
import { getTeams } from "../../../services/teamService"

const INPUT_STYLES = {
  inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]",
}

const projectSchema = Yup.object().shape({
  title: Yup.string().required("Project title is required"),
  description: Yup.string().optional(),
  teams: Yup.array().of(Yup.string()).required("Teams are required"),
})

interface Props {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  selectedItem?: any
  type: "create" | "edit"
  callBack: () => void
}

const CreateEditProjectModal: React.FC<Props> = ({
  isOpen,
  onOpenChange,
  selectedItem,
  type,
  callBack,
}) => {
  const [loading, setIsLoading] = useState(false)
  const [teams, setTeams] = useState([])

    useEffect(() => {
        const loadTeams = async () => {
            try {
                const response = await getTeams()
                setTeams(response)
            } catch (error) {
                console.error("Error fetching teams:", error)
                addToast({
                    title: "Error",
                    description: "Failed to load teams.",
                    color: "danger",
                    variant: "flat",
                })
            }
        }
        if (isOpen) {
            loadTeams()
        }
    }, [isOpen])

  const initialValuesProject = {
    title: type === "edit" && selectedItem 
        ? selectedItem.title || "" 
        : "",
    description: type === "edit" && selectedItem 
        ? selectedItem.description || "" 
        : "",
    teams: type === "edit" && selectedItem 
        ? selectedItem.teams.map(t => t._id) 
        : [],
  }

  const handleSubmit = async (values: any, { setSubmitting, resetForm }) => {
    setIsLoading(true)
    try {
        console.log(values)
        const submittedData = {
            ...values,
            teams: values.teams.length > 0 ? values.teams : undefined,
        };

        const res = type === "create"
            ? await addProject(submittedData)
            : await updateProject(selectedItem?._id, submittedData);

        if (res) {
            addToast({
                title: "Successful",
                description: `Project ${values.title} ${
                    type === "create" ? "created" : "updated"
                } successfully!`,
                color: "success",
                variant: "flat",
            })
            callBack()
            onOpenChange(false)
            resetForm()
            return
        }

        addToast({
            title: "Error",
            description: `Project ${values.title} ${type} failed!`,
            color: "danger",
            variant: "flat",
        })

        resetForm()
        onOpenChange(false)
    } catch (error) {
      console.error("Submission error:", error)
      addToast({
        title: "Error",
        description: "An error occurred while processing the project.",
        color: "danger",
        variant: "flat",
      })
    } finally {
      setSubmitting(false)
      setIsLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="xl">
      <ModalContent className="rounded-[16px] bg-background3">
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-white">
              {type === "create" ? "Create Project" : "Edit Project"}
            </ModalHeader>
            <ModalBody>
              <Formik
                initialValues={initialValuesProject}
                validationSchema={projectSchema}
                onSubmit={handleSubmit}
                enableReinitialize
              >
                {({ errors, touched, setFieldValue }) => (
                  <Form id="project-form" className="w-full grid grid-cols-1 gap-4">
                    <div>
                      <Field name="title">
                        {({ field }) => (
                          <Input
                            {...field}
                            type="text"
                            label="Project Title"
                            size="md"
                            className="dark"
                            classNames={INPUT_STYLES}
                            isRequired
                          />
                        )}
                      </Field>
                      {errors.title && touched.title ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="title" />
                        </div>
                      ) : null}
                    </div>
                    <div>
                      <Field name="description">
                        {({ field }) => (
                          <Textarea
                            {...field}
                            label="Project Description"
                            minRows={3}
                            className="dark"
                            classNames={INPUT_STYLES}
                          />
                        )}
                      </Field>
                      {errors.description && touched.description ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="description" />
                        </div>
                      ) : null}
                    </div>
                    <div>
                        <Field name="teams">
                        {({ field, form }) => {
                            return (
                              <Select
                                //   {...field}
                                  isRequired
                                  classNames={{
                                    base: "w-full dark",
                                    trigger: "h-14 !bg-background2 border-1 border-stroke !text-gray1",
                                    label: "hidden",
                                    listbox: "",
                                    popoverContent: "bg-background1",
                                  }}
                                  placeholder="Select Teams"
                                  selectionMode="multiple"
                                  selectedKeys={field.value}
                                  onSelectionChange={(keys) => {
                                    const values = Array.from(keys);
                                    form.setFieldValue("teams", values);
                                  }}
                              >
                                  { 
                                    teams.map((team) => (
                                        <SelectItem
                                          key={team._id}
                                          value={team._id}
                                          classNames={{
                                            base: "!bg-background1 !border-b-1 !border-none hover:!bg-background2 !rounded-[6px] !text-gray1",
                                          }}
                                          >
                                          {team.name}
                                        </SelectItem>
                                      ))
                                  }
                              </Select>
                            );
                        }}
                        </Field>
                      {errors.teams && touched.teams ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="teams" />
                        </div>
                      ) : null}
                    </div>
                  </Form>
                )}
              </Formik>
            </ModalBody>
            <ModalFooter>
              {type === "create" ? (
                <Button
                  isLoading={loading}
                  type="submit"
                  form="project-form"
                  color="primary"
                >
                  Create
                </Button>
              ) : type === "edit" ? (
                <Button
                  isLoading={loading}
                  type="submit"
                  form="project-form"
                  color="primary"
                >
                  Update
                </Button>
              ) : null}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  )
}

export default CreateEditProjectModal