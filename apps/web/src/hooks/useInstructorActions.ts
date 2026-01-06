'use client'

import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query'
import { InstructorsService } from '@/lib/api/services/instructors'
import { toast } from '@/lib/toast'

export function useInstructorActions() {
    const queryClient = useQueryClient()

    // Student Notes
    const addNote = useMutation({
        mutationFn: (data: { studentId: string; content: string }) =>
            InstructorsService.addStudentNote(data.studentId, data.content),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['instructor-notes'] })
        }
    })

    // Substitute Marketplace
    const createSubRequest = useMutation({
        mutationFn: (data: { classId: string; reason: string }) =>
            InstructorsService.createSubstituteRequest(data.classId, data.reason),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sub-requests'] })
        }
    })

    const getSocialPack = useMutation({
        mutationFn: () => InstructorsService.getSocialMediaPack()
    })

    return {
        addNote,
        createSubRequest,
        getSocialPack
    }
}

export function useSubRequests() {
    return useQuery({
        queryKey: ['instructor', 'sub-requests'],
        queryFn: () => InstructorsService.getSubstituteRequests()
    })
}
