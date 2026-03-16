import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import useGetAllJobs from '@/hooks/useGetAllJobs'

const Browse = () => {
  useGetAllJobs()
  const { allJobs, searchedQuery } = useSelector(store => store.job)
  const dispatch = useDispatch()

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""))
    }
  }, [dispatch])

  // ✅ Filter jobs based on search query
  const filteredJobs = allJobs.filter(job =>
    job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
    job.company.name.toLowerCase().includes(searchedQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchedQuery.toLowerCase())
  )

  return (
    <div>
      <Navbar />
      <div className='max-w-7xl mx-auto my-10'>
        <h1 className='font-bold text-xl my-10'>
          Search Results ({filteredJobs.length})
        </h1>
        <div className="grid grid-cols-3 gap-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <Job key={job._id} job={job} />
            ))
          ) : (
            <p>No jobs found matching your search.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Browse
