import React, { useState } from "react"
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Input,
    Textarea,
    Select, 
    SelectItem, 
    Avatar,
    Chip,
} from "@heroui/react"

const users = [
  {
    id: 1,
    name: "Tony Reichert",
    role: "CEO",
    team: "Management",
    status: "active",
    age: "29",
    avatar: "https://d2u8k2ocievbld.cloudfront.net/memojis/male/1.png",
    email: "tony.reichert@example.com",
  },
  {
    id: 2,
    name: "Zoey Lang",
    role: "Tech Lead",
    team: "Development",
    status: "paused",
    age: "25",
    avatar: "https://d2u8k2ocievbld.cloudfront.net/memojis/female/1.png",
    email: "zoey.lang@example.com",
  },
  {
    id: 3,
    name: "Jane Fisher",
    role: "Sr. Dev",
    team: "Development",
    status: "active",
    age: "22",
    avatar: "https://d2u8k2ocievbld.cloudfront.net/memojis/female/2.png",
    email: "jane.fisher@example.com",
  },
]

const INPUT_STYLES = {
    inputWrapper: "!bg-background2 !border-1 !border-stroke !rounded-[12px]"
}

const CreateEditProjectModal = ({ isOpen, onOpenChange, selectedItem, module, type }) => {
    const [selectedUsers, setSeletedUsers] = useState([])

    console.log(type)

    return (
        <>
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
            <ModalContent className="rounded-[16px] bg-background3">
            {(onClose) => (
                <>
                <ModalHeader className="flex flex-col gap-1 text-white">{type === 'create' ? 'Create Project' : 'Edit Project'}</ModalHeader>
                <ModalBody>
                    <Input 
                        type="text" 
                        label="Project Title" 
                        size="md" 
                        className="dark"
                        classNames={INPUT_STYLES}
                    />
                    <Textarea  
                        label="Description" 
                        size="sm" 
                        className="dark"
                        classNames={INPUT_STYLES}
                    />
                    <div className="w-full h-auto rounded-[12px] border-1 border-stroke bg-background2 p-4">
                        <Chip size="lg" radius="full" className="bg-background3 text-gray1 border-1 border-stroke" onClose={() => console.log("close")}>Large</Chip>
                    </div>
                    <Select
                        classNames={{
                            base: "w-full",
                            trigger: "h-16 !bg-background2 border-1 border-stroke !text-gray1",
                            label: "hidden",
                        }}
                        className="dark"
                        items={users}
                        placeholder="Select teams"
                        selectionMode="single"
                        renderValue={(items) => {
                            return items.map((item) => (
                                <div key={item.key} className="flex items-center gap-2">
                                    <Avatar alt={item?.data?.name} className="shrink-0" size="sm" src={item?.data?.avatar} />
                                    <div className="flex flex-col">
                                        <span>{item?.data?.name}</span>
                                        <span className="text-default-500 text-tiny">({item?.data?.email})</span>
                                    </div>
                                </div>
                            ))
                        }}
                        >
                        {(user) => (
                            <SelectItem key={user.id} textValue={user.name}>
                            <div className="flex gap-2 items-center">
                                <Avatar alt={user.name} className="shrink-0" size="sm" src={user.avatar} />
                                <div className="flex flex-col">
                                <span className="text-small">{user.name}</span>
                                <span className="text-tiny text-default-400">{user.email}</span>
                                </div>
                            </div>
                            </SelectItem>
                        )}
                        </Select>
                </ModalBody> 
                <ModalFooter>
                    <Button color="primary" onPress={onClose}>
                        Create
                    </Button>
                </ModalFooter>
                </>
            )}
            </ModalContent>
        </Modal>
        </>
    )
}

export default CreateEditProjectModal