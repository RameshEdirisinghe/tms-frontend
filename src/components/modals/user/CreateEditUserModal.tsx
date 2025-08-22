import React, { useState } from "react"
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
} from "@heroui/react"
import { Formik, Form, Field, ErrorMessage } from "formik"
import * as Yup from "yup"
import { jobRoles, positions, userRoles } from "../../../config/selectValues"
import { createUser, updateUser } from "../../../services/userService"

const INPUT_STYLES = {
  inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]",
}

const userSchema = Yup.object().shape({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  contactNumber: Yup.string()
    .matches(/^\d{10}$/, "Contact number must be 10 digits")
    .required("Contact number is required"),
  university: Yup.string().required("University is required"),
  jobRole: Yup.string().required("Job role is required"),
  position: Yup.string().required("Position is required"),
  userRole: Yup.string().required("User role is required"),
  password: Yup.string(),
})

const CreateEditUserModal = ({ isOpen, onOpenChange, selectedItem, module, type, callBack }) => {

  const [loading, setIsLoading] = useState(false)

  const initialValuesUsers = {
    fullName: type === "edit" && selectedItem ? selectedItem.fullName || "" : "",
    email: type === "edit" && selectedItem ? selectedItem.email || "" : "",
    contactNumber: type === "edit" && selectedItem ? selectedItem.contactNumber || "" : "",
    university: type === "edit" && selectedItem ? selectedItem.university || "" : "",
    jobRole: type === "edit" && selectedItem ? selectedItem.jobRole || "" : "",
    position: type === "edit" && selectedItem ? selectedItem.position || "" : "",
    userRole: type === "edit" && selectedItem ? selectedItem.userRole || "" : "",
    password: type === "create" ? "password123" : undefined,
  }

  const handleCreateProduct = async (values, { setSubmitting, resetForm }) => {
    setIsLoading(true)
    try {
      if (type === "edit") delete values.password
      const submittedData = {
        ...values,
        jobRole: jobRoles.find((role) => role.value === values.jobRole)?.value || values.jobRole,
        position: positions.find((p) => p.value === values.position)?.value || values.position,
        userRole: userRoles.find((role) => role.value === values.userRole)?.value || values.userRole,
        _id: selectedItem?._id
      }

      const res = type === "create" 
        ? await createUser(submittedData) 
        : await updateUser(selectedItem?._id, submittedData)

      if(res){
        addToast({
          title: `Successful`,
          description: `User ${values.fullName} ${type}ed successfully!`,
          color: "success",
          variant: "flat",
        })
        callBack()
        onOpenChange(false)
        resetForm()
        return
      } 
      addToast({
        title: `Error`,
        description: `User ${values.fullName} ${type}ed unsuccessfully!`,
        color: "danger",
        variant: "flat",
      })

      resetForm()
      onOpenChange(false)
    } catch (error) {
      console.error("Submission error:", error)
    } finally {
      setSubmitting(false)
      setIsLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="4xl">
      <ModalContent className="rounded-[16px] bg-background3">
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-white">
              {type === "create" ? "Create User" : "Edit User"}
            </ModalHeader>
            <ModalBody>
              <Formik
                initialValues={initialValuesUsers}
                validationSchema={userSchema}
                onSubmit={handleCreateProduct}
                enableReinitialize
              >
                {({ errors, touched, setFieldValue }) => (
                  <Form id="user-form" className="w-full grid grid-cols-2 gap-4">
                    <div>
                      <Field name="fullName">
                        {({ field }) => (
                          <Input
                            {...field}
                            type="text"
                            label="Full Name"
                            size="md"
                            className="dark"
                            classNames={INPUT_STYLES}
                            onChange={(e) => {
                              field.onChange(e)
                            }}
                          />
                        )}
                      </Field>
                      {errors.fullName && touched.fullName ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="fullName" />
                        </div>
                      ) : null}
                    </div>
                    <div>
                      <Field name="email">
                        {({ field }) => (
                          <Input
                            {...field}
                            type="email"
                            label="Email"
                            size="md"
                            className="dark"
                            classNames={INPUT_STYLES}
                            isDisabled={selectedItem?.userRole == "SuperAdmin"}
                            onChange={(e) => {
                              field.onChange(e)
                            }}
                          />
                        )}
                      </Field>
                      {errors.email && touched.email ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="email" />
                        </div>
                      ) : null}
                    </div>
                    <div>
                      <Field name="contactNumber">
                        {({ field }) => (
                          <Input
                            {...field}
                            type="tel"
                            label="Contact Number"
                            size="md"
                            className="dark"
                            classNames={INPUT_STYLES}
                            onChange={(e) => {
                              field.onChange(e)
                            }}
                          />
                        )}
                      </Field>
                      {errors.contactNumber && touched.contactNumber ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="contactNumber" />
                        </div>
                      ) : null}
                    </div>
                    <div className={`${selectedItem?.userRole == "SuperAdmin" && 'hidden'}`}>
                      <Field name="university">
                        {({ field }) => (
                          <Input
                            {...field}
                            type="text"
                            label="University"
                            size="md"
                            className="dark"
                            classNames={INPUT_STYLES}
                            onChange={(e) => {
                              field.onChange(e)
                            }}
                          />
                        )}
                      </Field>
                      {errors.university && touched.university ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="university" />
                        </div>
                      ) : null}
                    </div>
                    {
                      <div className={`${selectedItem?.userRole == "SuperAdmin" && 'hidden'}`}>
                        <Field name="jobRole">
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
                              placeholder="Job Role"
                              selectionMode="single"
                              selectedKeys={field.value ? [field.value] : []}
                              onSelectionChange={(keys) => {
                                const value = Array.from(keys)[0] || ""
                                setFieldValue("jobRole", value)
                              }}
                            >
                              {jobRoles.map((role) => (
                                <SelectItem
                                  key={role.value}
                                  value={role.value}
                                  classNames={{
                                    base: "!bg-background1 !border-b-1 !border-none hover:!bg-background2 !rounded-[6px] !text-gray1",
                                  }}
                                >
                                  {role.label}
                                </SelectItem>
                              ))}
                            </Select>
                          )}
                        </Field>
                        {errors.jobRole && touched.jobRole ? (
                          <div className="text-red-500 text-sm mt-1">
                            <ErrorMessage name="jobRole" />
                          </div>
                        ) : null}
                      </div>
                    }
                    <div className={`${selectedItem?.userRole == "SuperAdmin" && 'hidden'}`}>
                      <Field name="position">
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
                            placeholder="Position"
                            selectionMode="single"
                            selectedKeys={field.value ? [field.value] : []}
                            onSelectionChange={(keys) => {
                              const value = Array.from(keys)[0] || ""
                              setFieldValue("position", value)
                            }}
                          >
                            {positions.map((role) => (
                              <SelectItem
                                key={role.value}
                                value={role.value}
                                classNames={{
                                  base: "!bg-background1 !border-b-1 !border-none hover:!bg-background2 !rounded-[6px] !text-gray1",
                                }}
                              >
                                {role.label}
                              </SelectItem>
                            ))}
                          </Select>
                        )}
                      </Field>
                      {errors.position && touched.position ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="position" />
                        </div>
                      ) : null}
                    </div>
                    <div className={`${selectedItem?.userRole == "SuperAdmin" ? 'col-span-1' : 'col-span-2'}`}>
                      <Field name="userRole">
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
                            placeholder="User Role"
                            selectionMode="single"
                            selectedKeys={field.value ? [field.value] : []}
                            isDisabled={selectedItem?.userRole == "SuperAdmin"}
                            onSelectionChange={(keys) => {
                              const value = Array.from(keys)[0] || ""
                              setFieldValue("userRole", value)
                            }}
                          >
                            {
                              userRoles
                              .map((role) => (
                                <SelectItem
                                  key={role.value}
                                  value={role.value}
                                  className={`${ selectedItem?.userRole !== 'SuperAdmin' && role.value === 'SuperAdmin' && 'hidden'}`}
                                  classNames={{
                                    base: "!bg-background1 !border-b-1 !border-none hover:!bg-background2 !rounded-[6px] !text-gray1",
                                  }}
                                >
                                  {role.label}
                                </SelectItem>
                              ))
                            }
                          </Select>
                        )}
                      </Field>
                      {errors.userRole && touched.userRole ? (
                        <div className="text-red-500 text-sm mt-1">
                          <ErrorMessage name="userRole" />
                        </div>
                      ) : null}
                    </div>
                  </Form>
                )}
              </Formik>
            </ModalBody>
            <ModalFooter>
              {type === "create" ? (
                <Button isLoading={loading} type="submit" form="user-form" color="primary">
                  Create
                </Button>
              ) : type === "edit" ? (
                <Button isLoading={loading} type="submit" form="user-form" color="primary">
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

export default CreateEditUserModal