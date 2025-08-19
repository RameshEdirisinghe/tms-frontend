import { useState, useEffect } from "react"
import {
  Button,
  Modal,
  ModalContent,
  ModalBody,
  ModalFooter,
  addToast
} from "@heroui/react"
import { OctagonAlert } from "lucide-react"
// import { useSelector, useDispatch } from "react-redux"
// import { deleteBrand } from "../../store/features/brandSlice"
// import { deleteCategory } from "../../store/features/categorySlice"
// import { deleteSubCategory } from "../../store/features/subCategorySlice"
// import { deleteProduct } from "../../store/features/productSlice"
// import { deleteOrder } from "../../store/features/orderSlice"

// slice object
const stateSlices = {
  announcements: 'announcements',
  documents: 'documents',
  projects: 'projects',
  teams: 'teams',
  employees: 'employees',
}

const DeleteModal = ({ isOpen, onOpenChange, selectedItem, module }) => {
    // const dispatch = useDispatch()
    // const { data, loading, error } = useSelector((state) => state[stateSlices[module]])

    const [name, setName] = useState("")
    const [id, setId] = useState(null)

    // update state when selectedItem & isOpen changes
    useEffect(() => {
        if (selectedItem) {
            setName(selectedItem?.name || selectedItem?.firstName)
            setId(selectedItem?.id)
        }
    }, [isOpen, selectedItem])

    // delete handler
    const deleteHandler = async (onClose) => {
        try {

            console.log(name)

            // if (module === "brands") {
            //     await dispatch(deleteBrand(id)).unwrap()
            // } else if (module === "categories") {
            //     await dispatch(deleteCategory(id)).unwrap()
            // } else if (module === "subCategories") {
            //     await dispatch(deleteSubCategory(id)).unwrap()
            // } else if (module === "products") {
            //     await dispatch(deleteProduct(id)).unwrap()
            // } else if (module === "orders") {
            //     await dispatch(deleteOrder(id)).unwrap()
            // }

            // if(!error){
            //     addToast({
            //         title: `Successfull`,
            //         description: `${name} deleted successfully!`,
            //         color: "success",
            //         variant: "flat",
            //     })
            //     onClose()
            //     return
            // } 

            // addToast({
            //     title: `Error`,
            //     description: `${name} deleted unsuccessfully!`,
            //     color: "danger",
            //     variant: "flat",
            // })

        } catch (err) {
            console.error(`Failed to delete ${name} :`, err)
        }
    }

    return (
        <Modal 
            isOpen={isOpen} 
            onOpenChange={onOpenChange} 
            backdrop="blur" 
            className="dark" 
            classNames={{ closeButton: "hidden" }}
            size="lg"
        >
            <ModalContent>
                {(onClose) => (
                <>
                    <ModalBody className="bg-background3">
                        <div className="w-full h-auto flex flex-col justify-center items-center gap-4 pt-6">
                            <OctagonAlert size={80} className="text-red-700"/>
                            <p className="text-white text-[18px] px-12 text-center">
                                Do you want to delete the 
                                {/* {name}  */}
                                permanently?
                            </p>
                            <p className="text-gray1 text-[16px]">
                                This action cannot undone
                            </p>
                        </div>
                    </ModalBody>
                    <ModalFooter className="w-full h-auto bg-background3 flex flex-row justify-center items-center pb-8">
                        <Button
                            color="danger"
                            className="rounded-[8px]"
                            onPress={()=>{deleteHandler(onClose)}}
                            // isLoading={loading}
                        >
                            Delete
                        </Button>
                        <Button
                            className="rounded-[8px]"
                            onPress={()=>{onClose()}}
                        >
                            Cancel
                        </Button>
                    </ModalFooter>
                </>
                )}
            </ModalContent>
        </Modal>
    )
}

export default DeleteModal