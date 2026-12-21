import React from 'react'

import Avatar, { PALETTES } from "@winkfold/avatars"

export default function UserAvatar({ username }) {
  return (
    <Avatar
        name = {username}
        variant = "blocks"
        size={80}
        colors={PALETTES.vivid}
        interactive
    />
  )
}
