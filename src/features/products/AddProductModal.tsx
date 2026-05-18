import { Button, Col, Flex, Form, Modal, Row, Typography } from 'antd'
import type { UploadFile } from 'antd'
import { Card } from '../../components/ui/Card'
import { FormFileUpload } from '../../components/ui/form/FormFileUpload'
import { FormInput } from '../../components/ui/form/FormInput'
import { FormSelect } from '../../components/ui/form/FormSelect'
import { FormTextArea } from '../../components/ui/form/FormTextArea'
import { useAppDispatch } from '../../store/hooks'
import { addProduct } from '../../store/products/productsSlice'
import type { ProductCategory } from '../../types/product'
import { uploadFileListToDataUrls } from '../../utils/fileToDataUrl'

const CATEGORY_OPTIONS: { value: ProductCategory; label: ProductCategory }[] = [
  { value: 'Running', label: 'Running' },
  { value: 'Casual', label: 'Casual' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Trail', label: 'Trail' },
  { value: 'Lifestyle', label: 'Lifestyle' },
  { value: 'Training', label: 'Training' },
]

type AddProductFormValues = {
  name: string
  description: string
  category: ProductCategory
  processingTime: string
  price: number
  photos?: UploadFile[]
}

type AddProductModalProps = {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AddProductModal({
  open,
  onClose,
  onSuccess,
}: AddProductModalProps) {
  const dispatch = useAppDispatch()
  const [form] = Form.useForm<AddProductFormValues>()

  const handleClose = () => {
    form.resetFields()
    onClose()
  }

  const handleSubmit = async () => {
    const values = await form.validateFields()
    const images = await uploadFileListToDataUrls(values.photos)
    dispatch(
      addProduct({
        name: values.name,
        price: Number(values.price),
        category: values.category,
        status: 'Active',
        description: values.description,
        processingTime: values.processingTime,
        // Reasonable defaults for fields not collected by this form yet.
        vendor: 'In-house',
        images,
        colors: ['Black'],
        sizes: ['US-7', 'US-8', 'US-9'],
      }),
    )
    form.resetFields()
    onSuccess()
  }

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      width={1080}
      centered
      destroyOnHidden
      title={
        <Flex vertical gap={2}>
          <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
            Add Product
          </Typography.Title>
          <Typography.Text type="secondary" style={{ fontSize: 13 }}>
            Provide product details, images, and pricing to make your Product
            available on the platform
          </Typography.Text>
        </Flex>
      }
      className="add-product-modal"
      footer={
        <Flex justify="flex-end" gap={10}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="primary" onClick={() => form.submit()}>
            Add Product
          </Button>
        </Flex>
      }
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark="optional"
        initialValues={{
          name: '',
          description: '',
          processingTime: '',
        }}
        onFinish={handleSubmit}
      >
        <Row gutter={20}>
          <Col xs={24} md={12}>
            <Card padding="lg" className="add-product-modal__card">
              <Typography.Title level={5} style={{ marginTop: 0, fontWeight: 600 }}>
                General Information
              </Typography.Title>

              <FormInput
                name="name"
                label="Name"
                required
                placeholder="Product Name"
              />

              <FormTextArea
                name="description"
                label="Description"
                required
                placeholder="Add Description........"
                rows={4}
              />

              <FormSelect
                name="category"
                label="Category"
                required
                options={CATEGORY_OPTIONS}
                placeholder="Select"
              />

              <Row gutter={12}>
                <Col span={12}>
                  <FormInput
                    name="processingTime"
                    label="Processing Time"
                    required
                    placeholder="Enter Time"
                  />
                </Col>
                <Col span={12}>
                  <FormInput
                    name="price"
                    label="Price"
                    required
                    type="number"
                    placeholder="$ Enter Price"
                  />
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card padding="lg" className="add-product-modal__card">
              <Typography.Title level={5} style={{ marginTop: 0, fontWeight: 600 }}>
                Product Media
              </Typography.Title>

              <FormFileUpload
                name="photos"
                label="Product Photos"
                required
                hint="1600 × 1200 (4:3) recommended, up to 10MB"
              />
            </Card>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
