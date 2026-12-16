

'use client'

import { useState, useMemo } from "react"

export const useAboutTeam = (members = []) => {
    const [selectedMemberId, setSelectedMemberId] = useState(null)

    const selectedMember = useMemo(
        () => members.find((member) => member.id === selectedMemberId) ?? null,
        [members, selectedMemberId]
    )

    const toggleMember = (id) => {
        setSelectedMemberId((prev) => (prev === id ? null : id))
    }

    return {
        members,
        selectedMember,
        selectedMemberId,
        toggleMember,
    }
}