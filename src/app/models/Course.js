const mongoose = require('mongoose')
const slug = require('mongoose-slug-updater')
// const AutoIncrement = require('mongoose-sequence')(mongoose)
const mongooseDelete = require('mongoose-delete')
// const { TRUE } = require('sass')

const Schema = mongoose.Schema

const CourseSchema = new Schema(
    {
        _id: Number,
        name: { type: String, required: true },
        description: { type: String, maxLength: 600 },
        image: { type: String },
        videoId: { type: String, required: true },
        level: { type: String },
        slug: { type: String, slug: 'name', unique: true },
    },
    {
        // _id: false,
        timestamps: true,
    },
)

//Custom query helpers
CourseSchema.query.sortable = function (req) {
    if (Object.prototype.hasOwnProperty.call(req.query, '_sort')) {
        const isValidtype = ['asc', 'desc'].includes(req.query.type)
        return this.sort({
            [req.query.column]: isValidtype ? req.query.type : 'desc',
        })
    }
    return this
}
// auto increment id
CourseSchema.pre('save', async function () {
    if (this.isNew) {
        const count = await mongoose.model('Course').countDocuments()
        this._id = count + 1
    }
})

//Add plugins
mongoose.plugin(slug)

// CourseSchema.plugin(AutoIncrement, {
//     inc_field: '_id', })

CourseSchema.plugin(mongooseDelete, {
    deletedAt: true,
    overrideMethods: 'all',
})

module.exports = mongoose.model('Course', CourseSchema)
