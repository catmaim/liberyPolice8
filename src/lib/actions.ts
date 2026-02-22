'use server'

import { revalidatePath } from 'next/cache'
import { supabase } from './supabase'
import { Database } from './supabase'

type Document = Database['public']['Tables']['documents']['Row']
type DocumentInsert = Database['public']['Tables']['documents']['Insert']

export async function getDocuments(filters?: {
  province?: string
  category?: string
  status?: string
  search?: string
}) {
  try {
    let query = supabase
      .from('documents')
      .select(`
        *,
        region8_units (
          id,
          name,
          province,
          code
        )
      `)
      .order('created_at', { ascending: false })

    // Apply filters
    if (filters?.province) {
      query = query.eq('region8_units.province', filters.province)
    }

    if (filters?.category) {
      query = query.eq('category', filters.category)
    }

    if (filters?.status) {
      query = query.eq('status', filters.status)
    }

    if (filters?.search) {
      query = query.or(`order_no.ilike.%${filters.search}%,title.ilike.%${filters.search}%`)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching documents:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getDocuments:', error)
    return []
  }
}

export async function createDocument(document: DocumentInsert) {
  try {
    const { data, error } = await supabase
      .from('documents')
      .insert(document)
      .select()
      .single()

    if (error) {
      console.error('Error creating document:', error)
      throw new Error('Failed to create document')
    }

    // Revalidate the dashboard page to show new data
    revalidatePath('/dashboard')
    revalidatePath('/')

    return data
  } catch (error) {
    console.error('Error in createDocument:', error)
    throw error
  }
}

export async function uploadDocumentFile(file: File, documentId: string) {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${documentId}.${fileExt}`
    const filePath = `documents/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('documents')
      .upload(filePath, file, {
        upsert: true
      })

    if (uploadError) {
      console.error('Error uploading file:', uploadError)
      throw new Error('Failed to upload file')
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('documents')
      .getPublicUrl(filePath)

    return publicUrl
  } catch (error) {
    console.error('Error in uploadDocumentFile:', error)
    throw error
  }
}

export async function updateDocumentStatus(id: string, status: string) {
  try {
    const { error } = await supabase
      .from('documents')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) {
      console.error('Error updating document status:', error)
      throw new Error('Failed to update document status')
    }

    revalidatePath('/dashboard')
    revalidatePath('/')
    return true
  } catch (error) {
    console.error('Error in updateDocumentStatus:', error)
    throw error
  }
}

export async function deleteDocument(id: string) {
  try {
    // First get the document to get file path
    const { data: document } = await supabase
      .from('documents')
      .select('file_path')
      .eq('id', id)
      .single()

    // Delete file from storage if exists
    if (document?.file_path) {
      const fileName = document.file_path.split('/').pop()
      if (fileName) {
        await supabase.storage
          .from('documents')
          .remove([`documents/${fileName}`])
      }
    }

    // Delete document from database
    const { error } = await supabase
      .from('documents')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting document:', error)
      throw new Error('Failed to delete document')
    }

    revalidatePath('/dashboard')
    revalidatePath('/')
    return true
  } catch (error) {
    console.error('Error in deleteDocument:', error)
    throw error
  }
}

export async function getDocumentStats() {
  try {
    const { data: documents } = await supabase
      .from('documents')
      .select('status, category, region8_units!inner(province)')

    if (!documents) {
      return {
        total: 0,
        byStatus: {},
        byCategory: {},
        byProvince: {}
      }
    }

    const stats = {
      total: documents.length,
      byStatus: {} as Record<string, number>,
      byCategory: {} as Record<string, number>,
      byProvince: {} as Record<string, number>
    }

    documents.forEach(doc => {
      // Count by status
      stats.byStatus[doc.status] = (stats.byStatus[doc.status] || 0) + 1
      
      // Count by category
      stats.byCategory[doc.category] = (stats.byCategory[doc.category] || 0) + 1
      
      // Count by province
      if (doc.region8_units) {
        const province = doc.region8_units.province
        stats.byProvince[province] = (stats.byProvince[province] || 0) + 1
      }
    })

    return stats
  } catch (error) {
    console.error('Error in getDocumentStats:', error)
    return {
      total: 0,
      byStatus: {},
      byCategory: {},
      byProvince: {}
    }
  }
}
