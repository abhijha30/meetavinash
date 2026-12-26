import Image from 'next/image'
import { PERSON_IMAGE_PATH } from '@/lib/constants/site'

export default function BrandAvatar() {
  return (
    <Image
      className="brand-avatar"
      src={PERSON_IMAGE_PATH}
      alt=""
      width={40}
      height={40}
      sizes="40px"
      unoptimized
      style={{ objectPosition: '50% 20%' }}
    />
  )
}
